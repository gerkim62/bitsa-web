import "server-only";
import { revalidateTag, cacheTag, updateTag } from "next/cache";
import { GLOBAL_CACHE_TAG } from "./constants";
import { Prisma } from "@/prisma/generated";

type ModelName = keyof typeof Prisma.ModelName;

/**
 * Cache tag patterns used in the application:
 * - Global: "cache" - invalidates ALL cache entries
 * - Global + Model: "cache:Unit" - invalidates all Units
 * - Global + Model + ID: "cache:Unit:456" - invalidates a specific entity by ID
 */
type CacheTag =
  | typeof GLOBAL_CACHE_TAG // "cache" - global tag
  | `${typeof GLOBAL_CACHE_TAG}:${ModelName}` // "cache:Unit" - model
  | `${typeof GLOBAL_CACHE_TAG}:${ModelName}:${string | number}`; // "cache:Unit:456" - specific entity

type CachingFnArgs = {
  model: ModelName;
  id?: string | number;
};

type PurgeCacheInput =
  | (CachingFnArgs & { mode: "swr" | "immediate" })
  | (CachingFnArgs & { mode: "swr" | "immediate" })[];

function getCacheTags({
  model,
  id,
  includeGlobalTag = true,
  includeModelTag = true,
}: CachingFnArgs & {
  includeGlobalTag: boolean;
  includeModelTag: boolean;
}): CacheTag[] {
  const tags: CacheTag[] = [];

  if (includeGlobalTag) tags.push(GLOBAL_CACHE_TAG);

  if (includeModelTag) tags.push(`${GLOBAL_CACHE_TAG}:${model}`);

  if (id) tags.push(`${GLOBAL_CACHE_TAG}:${model}:${id}`);

  return tags;
}

function purgeCache(input: PurgeCacheInput) {
  const argsArray = Array.isArray(input) ? input : [input];
  const purgedTags = new Set<CacheTag>();

  console.log(`CACHING: Tags purge requested for`, argsArray);

  for (const { model, id, mode } of argsArray) {
    const tags = getCacheTags({
      model,
      id,
      includeGlobalTag: false,
      includeModelTag: true,
    });

    tags.forEach((tag) => {
      if (purgedTags.has(tag)) return;
      if (mode === "swr") {
        revalidateTag(tag, "max");
      } else if (mode === "immediate") {
        updateTag(tag);
      }
      purgedTags.add(tag);
    });
  }

  console.log(
    `CACHING: Tags purge done.`,
    purgedTags.size,
    "following tags purged:"
  );
  console.log([...purgedTags].join(", "));
}

function enrollToCaching(inputs: CachingFnArgs[] | CachingFnArgs) {
  const tags = (Array.isArray(inputs) ? inputs : [inputs]).flatMap(
    ({ model, id }) =>
      getCacheTags({
        model,
        id,
        includeGlobalTag: true,
        includeModelTag: true,
      })
  );

  const uniqueTags = Array.from(new Set(tags));

  console.log(`CACHING: Tags enroll requested.`, uniqueTags);
  cacheTag(...uniqueTags);
  console.log(`CACHING: Tags enroll done.`, uniqueTags.length, "tags enrolled");
}

function purgeGlobalCache() {
  revalidateTag(GLOBAL_CACHE_TAG, "max");
  console.log("CACHING: Global cache purge requested, done", GLOBAL_CACHE_TAG);
}

export { purgeCache, enrollToCaching, purgeGlobalCache };
