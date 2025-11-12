import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Clock, XCircle, BarChart3 } from 'lucide-react';
import { Calendar, Tag, Heart, MessageCircle, Eye } from 'lucide-react';
import Link from 'next/link';
import { Article } from '../schemas/article';
import { formatDateTime } from '@/lib/formaters';

interface ArticleCardProps {
  article: Article;
  currentTab?: 'all' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED';
}

export function ArticleCard({ article, currentTab }: ArticleCardProps) {
  const getStatusConfig = (status: Article['status']) => {
    switch (status) {
      case 'PUBLISHED':
        return { icon: CheckCircle, variant: 'default' as const, label: 'Published' };
      case 'PENDING_REVIEW':
        return { icon: Clock, variant: 'secondary' as const, label: 'Pending Review' };
      case 'REJECTED':
        return { icon: XCircle, variant: 'destructive' as const, label: 'Rejected' };
      default:
        return { icon: Clock, variant: 'outline' as const, label: status };
    }
  };

  const statusConfig = getStatusConfig(article.status);
  const StatusIcon = statusConfig.icon;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
          <CardTitle className="text-xl sm:text-2xl wrap-break-word pr-2 flex-1 min-w-0">
            {article.title}
          </CardTitle>
          <Badge variant={statusConfig.variant} className="gap-1 shrink-0">
            <StatusIcon className="h-3 w-3" />
            {statusConfig.label}
          </Badge>
        </div>
        <div 
          className="line-clamp-2 mt-2 wrap-break-word text-sm text-muted-foreground prose prose-sm max-w-none prose-p:my-0 prose-headings:my-0"
          dangerouslySetInnerHTML={{ __html: article.body }}
        />
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground w-full sm:w-auto">
            <div className="flex items-center gap-1.5 shrink-0">
              <Calendar className="h-4 w-4" />
              <span className="whitespace-nowrap">{formatDateTime(article.createdAt)}</span>
            </div>
            {article.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="h-4 w-4 shrink-0" />
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="break-all">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {article.engagement && (
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{article.engagement.likesCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                <span>{article.engagement.commentsCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{article.engagement.viewsCount}</span>
              </div>
            </div>
          )}

          <div className="flex gap-2 w-full sm:w-auto shrink-0">
            {article.status !== 'PUBLISHED' && (
              <Button variant="outline" size="sm" className="flex-1 sm:flex-none" asChild>
                <Link href={`/write/${article.slug}`}>Edit</Link>
              </Button>
            )}
            {article.status === 'PUBLISHED' && (
              <div className="flex-1 sm:flex-none text-xs text-muted-foreground">
                To edit, ask admin to unpublish
              </div>
            )}
            <Button variant="ghost" size="sm" className="flex-1 sm:flex-none" asChild>
              <Link href={`/blog/${article.slug}?source=my-articles${currentTab && currentTab !== 'all' ? `&tab=${currentTab}` : ''}`}>Preview</Link>
            </Button>
            {article.status === 'PUBLISHED' && (
              <Button variant="ghost" size="sm" className="flex-1 sm:flex-none" asChild>
                <Link href={`/article-analytics/${article.slug}`}>
                  <BarChart3 className="h-4 w-4 mr-1" />
                  Analytics
                </Link>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}