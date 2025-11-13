import { formatDateTime } from '@/lib/formaters';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ViewCounter } from './engagement/view-counter';
import { ArticleEngagementDisplay } from './engagement/article-engagement-display';
import { CommentBox } from './engagement/comment-box';
import { CommentsList } from './engagement/comments-list';
import { ArticleEngagement, ArticleComment } from '../schemas/engagement';
import { ClientOnly } from '@/components/client-only';

interface ArticleDisplayProps {
    article: {
        id: number;
        title: string;
        body: string;
        author: {
            name?: string;
            email?: string;
        };
        createdAt: Date;
        tags: string[];
    };
    engagement?: ArticleEngagement | null;
    comments?: ArticleComment[];
    slug: string;
    showBackButton?: boolean;
    backHref?: string;
    backButtonLabel?: string;
}

export default function ArticleDisplay({
    article,
    engagement,
    comments = [],
    slug,
    showBackButton = false,
    backHref = '/articles',
    backButtonLabel = 'Back'
}: ArticleDisplayProps) {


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
                    <time dateTime={article.createdAt.toISOString()}>
                        {formatDateTime(article.createdAt)}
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

            {/* View Counter - invisible component */}
            <ClientOnly>
                <ViewCounter articleId={article.id} slug={slug} />
            </ClientOnly>

            {/* Engagement Section */}
            {engagement && (
                <div className="mt-12 pt-8 border-t">
                    <ArticleEngagementDisplay
                        articleId={article.id}
                        initialEngagement={engagement}
                    />

                    {/* Comments Section */}
                    <div id="comments-section" className="mt-8">
                        <h3 className="text-xl font-semibold mb-6">Comments</h3>

                        <div className="space-y-6">
                            <CommentBox
                                articleId={article.id}
                            />

                            <CommentsList
                                comments={comments}
                                loading={false}
                            />
                        </div>
                    </div>
                </div>
            )}
        </article>
    );
}