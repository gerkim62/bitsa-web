
import { ArticleComment } from "../../schemas/engagement";
import { CommentDisplay } from "./comment-display";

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
        <CommentDisplay
          key={comment.id}
          comment={comment}
        />
      ))}
    </div>
  );
}