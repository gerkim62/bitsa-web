import { Suspense } from "react";
import ArticlesAdminTab from "./articles";
import ArticlesSkeleton from "./articles/articles-skeleton";

const ArticlesTab = async ({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  return (
    <Suspense fallback={<ArticlesSkeleton />}>
      <ArticlesAdminTab searchParams={searchParams} />
    </Suspense>
  );
};

export default ArticlesTab;