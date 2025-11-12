"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArticleComment } from "../../schemas/engagement";
import { formatDateTime } from "@/lib/formaters";

interface CommentsListProps {
  comments: ArticleComment[];
  loading?: boolean;
}

export function CommentsList({ comments, loading = false }: CommentsListProps) {
  if (loading && comments.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">Loading comments...</div>;
  }

  if (comments.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No comments yet. Be the first to comment!</div>;
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={comment.commenter.image || undefined} />
            <AvatarFallback>
              {comment.commenter.name?.[0]?.toUpperCase() || comment.commenter.email[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">
                {comment.commenter.name || comment.commenter.email}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDateTime(comment.commentedAt)}
              </span>
            </div>
            <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}