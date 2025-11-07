import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PenSquare } from 'lucide-react';
import { ArticleCard } from '@/features/articles/components/ArticleCard';
import { EmptyState } from '@/features/articles/components/EmptyState';
import { Article } from '@/features/articles/schemas/article';

export default function MyArticles() {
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
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">
              All Articles
              <Badge variant="secondary" className="ml-2">
                {articles.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="PUBLISHED">
              Published
              <Badge variant="secondary" className="ml-2">
                {filterArticles('PUBLISHED').length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="PENDING_REVIEW">
              Pending
              <Badge variant="secondary" className="ml-2">
                {filterArticles('PENDING_REVIEW').length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="REJECTED">
              Rejected
              <Badge variant="secondary" className="ml-2">
                {filterArticles('REJECTED').length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {articles.length === 0 ? (
              <EmptyState status="all" />
            ) : (
              articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))
            )}
          </TabsContent>

          <TabsContent value="PUBLISHED" className="space-y-4">
            {filterArticles('PUBLISHED').length === 0 ? (
              <EmptyState status="PUBLISHED" />
            ) : (
              filterArticles('PUBLISHED').map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))
            )}
          </TabsContent>

          <TabsContent value="PENDING_REVIEW" className="space-y-4">
            {filterArticles('PENDING_REVIEW').length === 0 ? (
              <EmptyState status="PENDING_REVIEW" />
            ) : (
              filterArticles('PENDING_REVIEW').map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))
            )}
          </TabsContent>

          <TabsContent value="REJECTED" className="space-y-4">
            {filterArticles('REJECTED').length === 0 ? (
              <EmptyState status="REJECTED" />
            ) : (
              filterArticles('REJECTED').map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}