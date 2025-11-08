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

const articleSchema = z.object({
    title: z.string().min(1, "Title is required").max(200, "Title is too long"),
    body: z.string().min(1, "Article body is required"),
    bannerImage: z.instanceof(File).optional(),
    tags: z.array(z.string()).min(1, "At least one tag is required"),
});

type ArticleFormData = z.infer<typeof articleSchema>;

interface ArticleFormProps {
    onSubmit?: (data: ArticleFormData) => void;
}

export default function ArticleForm({ onSubmit }: ArticleFormProps) {
    const [tags, setTags] = useState<string[]>([]);

    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
    } = useForm<ArticleFormData>({
        resolver: zodResolver(articleSchema),
        defaultValues: {
            title: "",
            body: "",
            tags: [],
        },
    });

    const bodyValue = useWatch({ control, name: "body" });

    const handleFormSubmit = (data: ArticleFormData) => {
        onSubmit?.(data);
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

            {/* Banner Image Field */}
            <Field>
                <FieldLabel htmlFor="bannerImage">Banner Image (optional)</FieldLabel>
                <Input
                    id="bannerImage"
                    type="file"
                    accept="image/*"
                    {...register("bannerImage")}
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        setValue("bannerImage", file, { shouldValidate: true });
                    }}
                />
                {errors.bannerImage && (
                    <FieldError>{errors.bannerImage.message}</FieldError>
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
                        />
                    </TagsInputList>
                </TagsInput>
                {errors.tags && (
                    <FieldError>{errors.tags.message}</FieldError>
                )}
            </Field>

            <Button type="submit">Submit Article</Button>
        </form>
    );
}