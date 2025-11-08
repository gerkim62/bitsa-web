import { Button } from '@/components/ui/button';
import { PenSquare } from 'lucide-react';
import Link from 'next/link';
import { createLoader, parseAsInteger, parseAsStringEnum } from 'nuqs/server';
import { ArticlesTabNavigation } from '@/features/articles/components/ArticlesTabNavigation';
import { ArticlesContent } from '@/features/articles/components/ArticlesContent';
import { getArticles, getArticleCounts } from '@/features/articles/server/get-articles';
import { ErrorUI } from '@/components/error-ui';

export const dynamic = 'force-dynamic'

const tabParser = parseAsStringEnum(['all', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']).withDefault('all')
const pageParser = parseAsInteger.withDefault(1)
const limitParser = parseAsInteger.withDefault(10)

const loadSearchParams = createLoader({
    tab: tabParser,
    page: pageParser,
    limit: limitParser,
})

export default async function MyArticles({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const searchParamsResolved = await searchParams
    const { tab, page, limit } = loadSearchParams(searchParamsResolved)

    const [result, countsResult] = await Promise.all([
        getArticles({ status: tab, page, limit }),
        getArticleCounts(),
    ]);

    if (!result.data?.success) {
        return <ErrorUI title={result.data?.message || "Failed to fetch articles"} />;
    }

    if (!countsResult.data?.success) {
        return <ErrorUI title={countsResult.data?.message || "Failed to fetch articles"} />;
    }

    const articles = result.data.payload;
    const paginationMeta = result.data.pagination;
    const articleCounts = countsResult.data.payload;

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl mx-auto py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">My Articles</h1>
            <p className="text-muted-foreground mt-2">Manage and view all your articles</p>
          </div>
          <Button asChild size="lg">
            <Link href="/write">
              <PenSquare className="mr-2 h-5 w-5" />
              Write Article
            </Link>
          </Button>
        </div>

        {/* Tabs */}
        <ArticlesTabNavigation articleCounts={articleCounts} />

        {/* Content */}
              <ArticlesContent articles={articles} tab={tab} paginationMeta={paginationMeta} searchParams={searchParamsResolved} />
      </div>
    </div>
  );
}