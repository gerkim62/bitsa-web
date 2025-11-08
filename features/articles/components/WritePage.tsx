"use client";

import ArticleForm from "./ArticleForm";

export default function WritePage() {
    return (
        <div className="sm:container mx-auto max-w-[95%] sm:p-8 py-4">
            <h1 className="text-3xl font-bold mb-6">Write New Article</h1>
            <ArticleForm />
        </div>
    );
}