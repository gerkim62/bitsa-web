"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAction } from "next-safe-action/hooks";
import { commentOnArticleAction } from "../../actions/comment-on-article";
import { ArticleComment } from "../../schemas/engagement";
import { toast } from "sonner";

interface CommentBoxProps {
  articleId: number;
  onCommentAdded?: (comment: ArticleComment) => void;
}

export function CommentBox({ articleId, onCommentAdded }: CommentBoxProps) {
  const [content, setContent] = useState("");

  const { execute: executeComment, isPending } = useAction(commentOnArticleAction, {
    onSuccess: ({ data }) => {
      if (data?.success && data.payload) {
        onCommentAdded?.(data.payload);
        setContent("");
        toast.success("Comment added successfully");
      } else {
        toast.error(data?.message || "Failed to add comment");
      }
    },
    onError: ({ error }) => {
      toast.error("An error occurred while adding the comment");
      console.error(error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) return;

    executeComment({
      articleId,
      content: content.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={isPending}
        rows={3}
        className="resize-none"
      />
      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isPending || !content.trim()}
          size="sm"
        >
          {isPending ? "Posting..." : "Post Comment"}
        </Button>
      </div>
    </form>
  );
}