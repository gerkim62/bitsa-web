import { notFound } from "next/navigation";
import ArticleDisplay from "@/features/articles/components/article-display";
import { getArticleBySlug } from "@/features/blog/server/get-article-by-slug";
import { getArticleEngagement } from "@/features/articles/server/get-article-engagement";
import { getArticleComments } from "@/features/articles/server/get-article-comments";
import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";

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

  // Get current user session
  const session = await getServerSessionWithCaching();
  const userId = session?.user?.id;

  // Fetch engagement data
  const engagementResult = await getArticleEngagement({ articleId: article.id, userId });
  const engagement = engagementResult.data?.success ? engagementResult.data.payload : null;

  // Fetch comments
  const commentsResult = await getArticleComments({ articleId: article.id, page: 1, limit: 10 });
  const comments = commentsResult.data?.success ? commentsResult.data.payload : [];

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
        id: article.id,
        title: article.title,
        body: article.body,
        author: article.author,
        createdAt: article.createdAt,
        tags: article.tags,
      }}
      engagement={engagement}
      comments={comments}
      slug={slug}
      showBackButton={true}
      backHref={backHref}
      backButtonLabel={backButtonLabel}
    />
  );
}