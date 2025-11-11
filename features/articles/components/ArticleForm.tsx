"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    TagsInput,
    TagsInputInput,
    TagsInputItem,
    TagsInputList,
} from "@/components/ui/tags-input";
import RichEditor from "@/components/rich-editor";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { useAction } from "next-safe-action/hooks";
import { createArticleAction } from "../actions/create-article";
import { updateArticleAction } from "../actions/update-article";
import { createArticleSchema, Article } from "../schemas/article";
import { toast } from "sonner";
import { useRouter } from "nextjs-toploader/app";

type ArticleFormData = z.infer<typeof createArticleSchema>;

interface ArticleFormProps {
    article?: Article;
    mode?: "create" | "edit";
}

export default function ArticleForm({ article, mode = "create" }: ArticleFormProps) {
    const [tags, setTags] = useState<string[]>(article?.tags || []);
    const router = useRouter();

    const isEdit = mode === "edit" && article;

    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
        reset
    } = useForm<ArticleFormData>({
        resolver: zodResolver(createArticleSchema),
        defaultValues: {
            title: article?.title || "",
            body: article?.body || "",
            tags: article?.tags || [],
        },
    });

    const bodyValue = useWatch({ control, name: "body" });

    const { execute: executeCreate, isPending: isCreatePending } = useAction(createArticleAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message);
                reset();
                router.push("/my/articles?tab=PENDING_REVIEW");
            } else {
                toast.error(data?.message || "Failed to create article");
            }
        },
        onError: ({ error }) => {
            toast.error("An error occurred while creating the article");
            console.error(error);
        },
    });

    const { execute: executeUpdate, isPending: isUpdatePending } = useAction(updateArticleAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message);
                router.push("/my/articles?tab=PENDING_REVIEW");
            } else {
                toast.error(data?.message || "Failed to update article");
            }
        },
        onError: ({ error }) => {
            toast.error("An error occurred while updating the article");
            console.error(error);
        },
    });

    const isPending = isCreatePending || isUpdatePending;

    const handleFormSubmit = (data: ArticleFormData) => {
        if (isEdit && article) {
            executeUpdate({ ...data, id: article.id });
        } else {
            executeCreate(data);
        }
    };

    const handleTagsChange = (newTags: string[]) => {
        setTags(newTags);
        setValue("tags", newTags, {
            shouldValidate: true,
        });
    };

    const handleBodyChange = (value: string) => {
        setValue("body", value, { shouldValidate: true });
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8">
            {/* Title Field */}
            <Field>
                <FieldLabel htmlFor="title">Title</FieldLabel>
                <Input
                    id="title"
                    {...register("title")}
                    placeholder="Enter article title"
                />
                {errors.title && (
                    <FieldError>{errors.title.message}</FieldError>
                )}
            </Field>

            {/* Body Field */}
            <Field>
                <FieldLabel htmlFor="body">Body</FieldLabel>
                <RichEditor
                    value={bodyValue}
                    onChange={handleBodyChange}
                    placeholder="Write your article content..."
                    className="min-h-[400px]"
                />
                {errors.body && (
                    <FieldError>{errors.body.message}</FieldError>
                )}
            </Field>



            {/* Tags Field */}
            <Field>
                <FieldLabel htmlFor="tags">Tags</FieldLabel>
                <TagsInput
                    value={tags}
                    onValueChange={handleTagsChange}
                    editable
                    addOnPaste
                >
                    <TagsInputList>
                        {tags.map((tag) => (
                            <TagsInputItem key={tag} value={tag}>
                                {tag}
                            </TagsInputItem>
                        ))}
                        <TagsInputInput
                            placeholder="Add tags..."
                            onBlur={(e) => {
                                // Get the current input value
                                const inputValue = e.target.value.trim();
                                if (inputValue && !tags.includes(inputValue)) {
                                    // Add the tag directly to the tags array
                                    const newTags = [...tags, inputValue];
                                    handleTagsChange(newTags);
                                    // Clear the input
                                    e.target.value = '';
                                }
                            }}
                        />
                    </TagsInputList>
                </TagsInput>
                {errors.tags && (
                    <FieldError>{errors.tags.message}</FieldError>
                )}
            </Field>

            <Button disabled={isPending} type="submit">
                <LoadingSwap isLoading={isPending}>
                    {isEdit ? "Update Article" : "Submit Article"}
                </LoadingSwap>
            </Button>
        </form>
    );
}