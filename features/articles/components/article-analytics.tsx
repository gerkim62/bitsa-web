import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Eye, Heart, MessageCircle, TrendingUp, Calendar, User, ArrowLeft } from "lucide-react";
import { formatDateTime } from "@/lib/formaters";
import Link from "next/link";

interface ArticleAnalyticsData {
  article: {
    id: number;
    title: string;
    slug: string;
    createdAt: Date;
    author: {
      id: string;
      name: string | null;
      email: string;
    };
    _count: {
      views: number;
      likes: number;
      comments: number;
    };
    views: Array<{
      viewer: {
        name: string | null;
        email: string;
      } | null;
      viewedAt: Date;
    }>;
    likes: Array<{
      liker: {
        name: string | null;
        email: string;
      };
      likedAt: Date;
    }>;
    comments: Array<{
      commenter: {
        name: string | null;
        email: string;
      };
      content: string;
      commentedAt: Date;
    }>;
  };
  recentActivity: {
    views: number;
    likes: number;
    comments: number;
    period: string;
  };
}

interface ArticleAnalyticsProps {
  data: ArticleAnalyticsData;
  showBackButton?: boolean;
  backHref?: string;
  backButtonLabel?: string;
}

export function ArticleAnalytics({
  data,
  showBackButton = false,
  backHref = '/my/articles',
  backButtonLabel = 'Back to Articles'
}: ArticleAnalyticsProps) {
  const { article, recentActivity } = data;

  const getEngagementRate = () => {
    const total = article._count.views;
    const engaged = article._count.likes + article._count.comments;
    return total > 0 ? ((engaged / total) * 100).toFixed(1) : '0.0';
  };

  return (
    <div className="space-y-6">
      {showBackButton && (
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>{backButtonLabel}</span>
        </Link>
      )}
      {/* Header Section */}
      <div className="bg-muted/50 rounded-lg p-6 border">
        <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold mb-2 wrap-break-word">{article.title}</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span>{article.author.name || article.author.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{formatDateTime(article.createdAt)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border shadow-sm self-center sm:self-auto">
            <TrendingUp className="h-5 w-5 text-primary" />
            <div>
              <div className="text-2xl font-bold text-primary">{getEngagementRate()}%</div>
              <div className="text-xs text-muted-foreground">Engagement</div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Eye className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{article._count.views.toLocaleString()}</div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-primary" />
              <p className="text-xs text-primary font-medium">
                +{recentActivity.views} in last {recentActivity.period}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{article._count.likes.toLocaleString()}</div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-primary" />
              <p className="text-xs text-primary font-medium">
                +{recentActivity.likes} in last {recentActivity.period}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{article._count.comments.toLocaleString()}</div>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-primary" />
              <p className="text-xs text-primary font-medium">
                +{recentActivity.comments} in last {recentActivity.period}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest interactions with your article
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Views */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Eye className="h-4 w-4 text-primary" />
                </div>
                <h5 className="text-sm font-semibold">Recent Views</h5>
              </div>
              <div className="space-y-2">
                {article.views.slice(0, 5).map((view, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {view.viewer?.name?.[0] || view.viewer?.email?.[0] || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {view.viewer?.name || view.viewer?.email || "Anonymous"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(view.viewedAt)}
                      </p>
                    </div>
                  </div>
                ))}
                {article.views.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Eye className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No views yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Likes */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-primary" />
                </div>
                <h5 className="text-sm font-semibold">Recent Likes</h5>
              </div>
              <div className="space-y-2">
                {article.likes.slice(0, 5).map((like, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {like.liker?.name?.[0] || like.liker?.email?.[0] || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {like.liker?.name || like.liker?.email || "Anonymous"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(like.likedAt)}
                      </p>
                    </div>
                  </div>
                ))}
                {article.likes.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Heart className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No likes yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Comments */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 text-primary" />
                </div>
                <h5 className="text-sm font-semibold">Recent Comments</h5>
              </div>
              <div className="space-y-2">
                {article.comments.slice(0, 5).map((comment, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {comment.commenter?.name?.[0] || comment.commenter?.email?.[0] || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {comment.commenter?.name || comment.commenter?.email || "Anonymous"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(comment.commentedAt)}
                      </p>
                    </div>
                  </div>
                ))}
                {article.comments.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No comments yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}