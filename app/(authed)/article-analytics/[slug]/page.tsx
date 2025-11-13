import { ErrorUI } from "@/components/error-ui";
import { ArticleAnalytics } from "@/features/articles/components/article-analytics";
import { getArticleAnalytics } from "@/features/articles/server/get-article-analytics";
import { getReadableActionResult } from "@/lib/safe-action";

interface ArticleAnalyticsPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ArticleAnalyticsPage({ params, searchParams }: ArticleAnalyticsPageProps) {
  const { slug } = await params;
  const searchParamsResolved = await searchParams;
  const source = typeof searchParamsResolved.source === 'string' ? searchParamsResolved.source : undefined;
  const tab = typeof searchParamsResolved.tab === 'string' ? searchParamsResolved.tab : undefined;

  const result = await getArticleAnalytics({ slug });

    const data = result.data?.payload;

    const { message, success } = getReadableActionResult(result);

    if (!success || !data) {
        return <ErrorUI title="Failed to load analytics" subtitle={message} />;
    }

  // Set back button based on source
  let backHref = "/my/articles";
  let backButtonLabel = "Back to My Articles";

  if (source === "admin") {
    backHref = "/admin?tab=articles";
    backButtonLabel = "Back to Admin";
  } else if (source === "my-articles") {
    backHref = `/my/articles${tab ? `?tab=${tab}` : ''}`;
    backButtonLabel = "Back to My Articles";
  }

  return (
    <div className="container max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Article Analytics</h1>
        <p className="text-muted-foreground mt-2">
          Detailed insights and engagement metrics for this article
        </p>
      </div>

          <ArticleAnalytics 
            data={data} 
            showBackButton={true}
            backHref={backHref}
            backButtonLabel={backButtonLabel}
          />
    </div>
  );
}