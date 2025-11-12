"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAction } from "next-safe-action/hooks";
import { commentOnArticleAction } from "../../actions/comment-on-article";
import { commentOnArticleSchema, ArticleComment } from "../../schemas/engagement";
import { toast } from "sonner";
import { Field, FieldError } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import AuthDialog from "@/features/auth/components/auth-dialog";

interface CommentBoxProps {
  articleId: number;
  onCommentAdded?: (comment: ArticleComment) => void;
}

type CommentFormData = {
  content: string;
};

export function CommentBox({ articleId, onCommentAdded }: CommentBoxProps) {
  const { data: session } = authClient.useSession();
  const isAuthenticated = !!session?.user;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentFormData>({
    resolver: zodResolver(commentOnArticleSchema.omit({ articleId: true })),
    defaultValues: {
      content: "",
    },
  });

  const { execute: executeComment } = useAction(commentOnArticleAction, {
    onSuccess: ({ data }) => {
      if (data?.success && data.payload) {
        onCommentAdded?.(data.payload);
        reset();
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

  const onSubmit = (data: CommentFormData) => {
    executeComment({
      articleId,
      content: data.content,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <Field>
        <Textarea
          placeholder="Write a comment..."
          {...register("content")}
          disabled={isSubmitting}
          rows={3}
          className="resize-none"
        />
        <FieldError>{errors.content?.message}</FieldError>
      </Field>
      <div className="flex justify-end">
        {isAuthenticated ? (
          <Button
            type="submit"
            disabled={isSubmitting}
            size="sm"
          >
            {isSubmitting ? "Posting..." : "Post Comment"}
          </Button>
        ) : (
          <AuthDialog>
            <Button
              type="button"
              size="sm"
            >
              Post Comment
            </Button>
          </AuthDialog>
        )}
      </div>
    </form>
  );
}