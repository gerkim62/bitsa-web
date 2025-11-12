"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAction } from "next-safe-action/hooks";
import { editCommentAction } from "../../actions/edit-comment";
import { editCommentSchema, ArticleComment } from "../../schemas/engagement";
import { toast } from "sonner";
import { Field, FieldError } from "@/components/ui/field";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface EditCommentProps {
  comment: ArticleComment;
  children: React.ReactNode;
  onCommentUpdated?: (updatedComment: unknown) => void;
}type EditCommentFormData = {
  content: string;
};

export function EditComment({ comment, children, onCommentUpdated }: EditCommentProps) {
    const [open, setOpen] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<EditCommentFormData>({
        resolver: zodResolver(editCommentSchema.omit({ commentId: true })),
        defaultValues: {
            content: comment.content,
        },
    });

  const { execute: executeEdit } = useAction(editCommentAction, {
    onSuccess: ({ data }) => {
      if (data?.success && data.payload) {
        // Pass the payload directly to parent component for type handling
        onCommentUpdated?.(data.payload);
        setOpen(false);
        reset();
        toast.success("Comment updated successfully");
      } else {
        toast.error(data?.message || "Failed to update comment");
      }
    },
    onError: () => {
      toast.error("An error occurred while updating the comment");
    },
  });    const onSubmit = (data: EditCommentFormData) => {
        executeEdit({ commentId: comment.id, content: data.content.trim() });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Edit Comment</DialogTitle>
                    <DialogDescription>
                        Make changes to your comment below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <Field>
                        <Textarea
                            placeholder="Edit your comment..."
                            {...register("content")}
                            disabled={isSubmitting}
                            rows={4}
                            className="resize-none"
                        />
                        <FieldError>{errors.content?.message}</FieldError>
                    </Field>
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}