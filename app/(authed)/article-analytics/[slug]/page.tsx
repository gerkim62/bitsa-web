import { ErrorUI } from "@/components/error-ui";
import { ArticleAnalytics } from "@/features/articles/components/ArticleAnalytics";
import { getArticleAnalytics } from "@/features/articles/server/get-article-analytics";
import { getReadableActionResult } from "@/lib/safe-action";

interface ArticleAnalyticsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleAnalyticsPage({ params }: ArticleAnalyticsPageProps) {
  const { slug } = await params;

  const result = await getArticleAnalytics({ slug });

    const data = result.data?.payload;

    const { message, success } = getReadableActionResult(result);

    if (!success || !data) {
        return <ErrorUI title="Failed to load analytics" subtitle={message} />;
    }

  return (
    <div className="container max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Article Analytics</h1>
        <p className="text-muted-foreground mt-2">
          Detailed insights and engagement metrics for this article
        </p>
      </div>

          <ArticleAnalytics data={data} />
    </div>
  );
}