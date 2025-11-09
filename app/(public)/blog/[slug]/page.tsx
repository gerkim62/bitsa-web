import { notFound } from "next/navigation";
import ArticleDisplay from "@/features/articles/components/ArticleDisplay";
import { getArticleBySlug } from "@/features/blog/server/get-article-by-slug";

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function BlogSlugPage({ params, searchParams }: BlogSlugPageProps) {
  const { slug } = await params;
  const searchParamsResolved = await searchParams;
  const source = typeof searchParamsResolved.source === 'string' ? searchParamsResolved.source : undefined;
  const tab = typeof searchParamsResolved.tab === 'string' ? searchParamsResolved.tab : undefined;

  const result = await getArticleBySlug({ slug });

  console.log("Article fetch result:", result, slug);


  if (!result.data?.success || !result.data.payload) {
    notFound();
  }

  const article = result.data.payload;

  // Set back button based on source
  let backHref = "/blog";
  let backButtonLabel = "Back to Blog";

  if (source === "admin") {
    backHref = "/admin?tab=articles";
    backButtonLabel = "Back to Admin";
  } else if (source === "my-articles") {
    backHref = `/my/articles${tab ? `?tab=${tab}` : ''}`;
    backButtonLabel = "Back to My Articles";
  }

  return (
    <ArticleDisplay
      article={{
        title: article.title,
        body: article.body,
        author: article.author,
        createdAt: article.createdAt,
        tags: article.tags,
      }}
      showBackButton={true}
      backHref={backHref}
      backButtonLabel={backButtonLabel}
    />
  );
}