"use client";

import ArticleForm from "./ArticleForm";
import { Article } from "../schemas/article";

interface EditPageProps {
    article: Article;
}

export default function EditPage({ article }: EditPageProps) {
    return (
        <div className="sm:container mx-auto max-w-[95%] sm:p-8 py-4">
            <h1 className="text-3xl font-bold mb-6">Edit Article</h1>
            <ArticleForm article={article} mode="edit" />
        </div>
    );
}