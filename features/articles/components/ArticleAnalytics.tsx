"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { formatDateTime } from "@/lib/formaters";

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
}

export function ArticleAnalytics({ data }: ArticleAnalyticsProps) {
  const { article, recentActivity } = data;

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{article._count.views.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{recentActivity.views} in last {recentActivity.period}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{article._count.likes.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{recentActivity.likes} in last {recentActivity.period}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{article._count.comments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{recentActivity.comments} in last {recentActivity.period}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Article Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Article Analytics</CardTitle>
          <CardDescription>
            Detailed analytics for &quot;{article.title}&quot;
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Article Details */}
            <div className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1">{article.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    Published {formatDateTime(article.createdAt)} by {article.author.name || article.author.email}
                  </p>
                </div>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    <span>{article._count.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    <span>{article._count.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" />
                    <span>{article._count.comments}</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Recent Views */}
                <div>
                  <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    Recent Views
                  </h5>
                  <div className="space-y-1">
                    {article.views.slice(0, 5).map((view, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <Avatar className="h-4 w-4">
                          <AvatarFallback className="text-[8px]">
                            {view.viewer?.name?.[0] || view.viewer?.email?.[0] || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate">
                          {view.viewer?.name || view.viewer?.email || "Anonymous"}
                        </span>
                        <span className="text-muted-foreground ml-auto">
                          {formatDateTime(view.viewedAt)}
                        </span>
                      </div>
                    ))}
                    {article.views.length === 0 && (
                      <p className="text-xs text-muted-foreground">No views yet</p>
                    )}
                  </div>
                </div>

                {/* Recent Likes */}
                <div>
                  <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    Recent Likes
                  </h5>
                  <div className="space-y-1">
                    {article.likes.slice(0, 5).map((like, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <Avatar className="h-4 w-4">
                          <AvatarFallback className="text-[8px]">
                            {like.liker?.name?.[0] || like.liker?.email?.[0] || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate">
                          {like.liker?.name || like.liker?.email || "Anonymous"}
                        </span>
                        <span className="text-muted-foreground ml-auto">
                          {formatDateTime(like.likedAt)}
                        </span>
                      </div>
                    ))}
                    {article.likes.length === 0 && (
                      <p className="text-xs text-muted-foreground">No likes yet</p>
                    )}
                  </div>
                </div>

                {/* Recent Comments */}
                <div>
                  <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" />
                    Recent Comments
                  </h5>
                  <div className="space-y-1">
                    {article.comments.slice(0, 5).map((comment, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <Avatar className="h-4 w-4">
                          <AvatarFallback className="text-[8px]">
                            {comment.commenter?.name?.[0] || comment.commenter?.email?.[0] || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate max-w-[80px]">
                          {comment.commenter?.name || comment.commenter?.email || "Anonymous"}
                        </span>
                        <span className="text-muted-foreground ml-auto text-[10px]">
                          {formatDateTime(comment.commentedAt)}
                        </span>
                      </div>
                    ))}
                    {article.comments.length === 0 && (
                      <p className="text-xs text-muted-foreground">No comments yet</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}