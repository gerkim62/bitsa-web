import { Button } from '@/components/ui/button';
import { PenSquare } from 'lucide-react';
import { ArticlesTabs } from '@/features/articles/components/ArticlesTabs';
import { Article } from '@/features/articles/schemas/article';

export const dynamic = 'force-dynamic'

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
              <ArticlesTabs articles={articles} />
      </div>
    </div>
  );
}