import { Button } from '@/components/ui/button';
import { PenSquare } from 'lucide-react';
import { createLoader, parseAsStringEnum } from 'nuqs/server';
import { ArticlesTabNavigation } from '@/features/articles/components/ArticlesTabNavigation';
import { ArticlesContent } from '@/features/articles/components/ArticlesContent';
import { Article } from '@/features/articles/schemas/article';

export const dynamic = 'force-dynamic'

const tabParser = parseAsStringEnum(['all', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']).withDefault('all')
const loadTab = createLoader({ tab: tabParser })

export default async function MyArticles({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const searchParamsResolved = await searchParams
  const { tab } = loadTab(searchParamsResolved)

  // Mock data - replace with actual API call
  const articles: Article[] = [
    {
      id: 1,
      slug: 'getting-started-with-react',
      title: 'Getting Started with React',
      body: 'React is a powerful library for building user interfaces...',
      tags: ['react', 'javascript', 'tutorial'],
      status: 'PUBLISHED',
      createdAt: '2025-11-01T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: 2,
      slug: 'understanding-prisma-orm',
      title: 'Understanding Prisma ORM',
      body: 'Prisma is a next-generation ORM that makes database access easy...',
      tags: ['prisma', 'database', 'orm'],
      status: 'PENDING_REVIEW',
      createdAt: '2025-11-05T14:30:00Z',
      updatedAt: '2025-11-05T14:30:00Z'
    },
    {
      id: 3,
      slug: 'typescript-best-practices',
      title: 'TypeScript Best Practices',
      body: 'TypeScript adds static typing to JavaScript...',
      tags: ['typescript', 'javascript', 'best-practices'],
      status: 'REJECTED',
      createdAt: '2025-10-28T09:15:00Z',
      updatedAt: '2025-10-29T11:20:00Z'
    }
  ];

  const filterArticles = (status: Article['status'] | 'all') => {
    if (status === 'all') return articles;
    return articles.filter(a => a.status === status);
  };

  const filteredArticles = filterArticles(tab);

  const articleCounts = {
    all: articles.length,
    PUBLISHED: articles.filter(a => a.status === 'PUBLISHED').length,
    PENDING_REVIEW: articles.filter(a => a.status === 'PENDING_REVIEW').length,
    REJECTED: articles.filter(a => a.status === 'REJECTED').length,
  };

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
            <a href="/write">
              <PenSquare className="mr-2 h-5 w-5" />
              Write Article
            </a>
          </Button>
        </div>

        {/* Tabs */}
        <ArticlesTabNavigation articleCounts={articleCounts} />

        {/* Content */}
        <ArticlesContent articles={filteredArticles} tab={tab} />
      </div>
    </div>
  );
}