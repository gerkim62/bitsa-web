import { notFound } from "next/navigation";
import ArticleDisplay from "@/features/articles/components/ArticleDisplay";
import { getArticleBySlug } from "@/features/blog/server/get-article-by-slug";

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogSlugPage({ params }: BlogSlugPageProps) {
  const { slug } = await params;

  const result = await getArticleBySlug({ slug });

  console.log("Article fetch result:", result, slug);


  if (!result.data?.success || !result.data.payload) {
    notFound();
  }

  const article = result.data.payload;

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
      backHref="/blog"
      backButtonLabel="Back to Blog"
    />
  );
}