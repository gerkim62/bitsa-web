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
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Write New Article</h1>
            <ArticleForm onSubmit={onSubmit} />
        </div>
    );
}