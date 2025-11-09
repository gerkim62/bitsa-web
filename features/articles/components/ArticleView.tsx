import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface ArticleDisplayProps {
    article: {
        title: string;
        body: string;
        author: {
            name?: string;
            email?: string;
        };
        createdAt: Date | string;
        tags: string[];
    };
    showBackButton?: boolean;
    backHref?: string;
    backButtonLabel?: string;
}

export default function ArticleDisplay({
    article,
    showBackButton = false,
    backHref = '/articles',
    backButtonLabel = 'Back'
}: ArticleDisplayProps) {
    const formatDate = (date: Date | string) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <article className="max-w-4xl mx-auto px-4 py-8">
            {showBackButton && (
                <Link
                    href={backHref}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>{backButtonLabel}</span>
                </Link>
            )}

            <header className="mb-8">
                <h1 className="text-4xl font-bold text-foreground mb-4">
                    {article.title}
                </h1>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span>By {article.author.name || article.author.email}</span>
                    <span>•</span>
                    <time dateTime={new Date(article.createdAt).toISOString()}>
                        {formatDate(article.createdAt)}
                    </time>
                </div>

                {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {article.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </header>

            <div
                className="typography"
                dangerouslySetInnerHTML={{ __html: article.body }}
            />
        </article>
    );
}