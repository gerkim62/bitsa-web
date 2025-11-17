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
import { LoadingSwap } from "@/components/ui/loading-swap";
import {
    Credenza,
    CredenzaContent,
    CredenzaDescription,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
    CredenzaBody,
} from "@/components/credenza";

interface EditCommentProps {
  comment: ArticleComment;
    children: React.ReactNode;
}type EditCommentFormData = {
  content: string;
};

export function EditComment({ comment, children }: EditCommentProps) {
    const [open, setOpen] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<EditCommentFormData>({
        resolver: zodResolver(editCommentSchema.omit({ commentId: true })),
        defaultValues: {
            content: comment.content,
        },
    });

  const { execute: executeEdit, isPending } = useAction(editCommentAction, {
    onSuccess: ({ data }) => {
          if (data?.success && data.payload) {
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
        <Credenza open={open} onOpenChange={setOpen}>
            <CredenzaTrigger asChild>
                {children}
            </CredenzaTrigger>
            <CredenzaContent className="sm:max-w-md">
                <CredenzaHeader>
                    <CredenzaTitle>Edit Comment</CredenzaTitle>
                    <CredenzaDescription>
                        Make changes to your comment below.
                    </CredenzaDescription>
                </CredenzaHeader>
                <CredenzaBody className="pb-4 md:pb-0">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <Field>
                            <Textarea
                                placeholder="Edit your comment..."
                                {...register("content")}
                                disabled={isPending}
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
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={isPending}
                            >
                                <LoadingSwap isLoading={isPending}>
                                    Save Changes
                                </LoadingSwap>
                            </Button>
                        </div>
                    </form>
                </CredenzaBody>
            </CredenzaContent>
        </Credenza>
    );
}