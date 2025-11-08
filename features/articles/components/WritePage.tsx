"use client";

import ArticleForm from "./ArticleForm";

interface ArticleFormData {
    title: string;
    body: string;
    bannerImage?: File;
    tags: string[];
}

export default function WritePage() {

    const onSubmit = (data: ArticleFormData) => {
        console.log("Article submitted:", data);
        // TODO: Implement submission logic
    };

    return (
        <div className="sm:container mx-auto max-w-[95%] sm:p-8 py-4">
            <h1 className="text-3xl font-bold mb-6">Write New Article</h1>
            <ArticleForm onSubmit={onSubmit} />
        </div>
    );
}