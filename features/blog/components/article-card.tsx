import { formatDate } from "@/lib/formaters";
import { Article } from "../schemas/article";
import { ArrowRight, Calendar, Tag, Heart, MessageCircle, Eye } from "lucide-react";
import Link from "next/link";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const mobilePreview = article.body.replace(/(<([^>]+)>)/gi, "").slice(0, 60) + (article.body.length > 60 ? "..." : "");
  const desktopPreview = article.body.replace(/(<([^>]+)>)/gi, "").slice(0, 200) + (article.body.length > 200 ? "..." : "");

  return (
    <Link href={`/blog/${article.slug}`}>
      <article className="group cursor-pointer">
      <div className="relative bg-linear-to-br from-card via-card to-card/98 rounded-2xl md:rounded-3xl border border-border/60 overflow-hidden hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-primary/[0.07] via-transparent to-transparent opacity-0 group-hover:opacity-100" />
        
        {/* Refined top accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-primary/40 via-primary/60 to-primary/40 opacity-0 group-hover:opacity-100" />

        <div className="relative p-6">
          {/* Clean metadata bar */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted/40 backdrop-blur-sm">
              <Calendar className="w-4 h-4 text-primary/60" />
              <time className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
                {formatDate(article.createdAt)}
              </time>
            </div>

            {/* Refined arrow button */}
            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-muted/30 flex items-center justify-center group-hover:bg-primary/90 group-hover:shadow-lg group-hover:shadow-primary/25">
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary-foreground" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            {/* Title with better typography */}
            <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-[1.2] tracking-tight group-hover:text-primary">
              {article.title}
            </h3>

            {/* Preview text */}
            <p className="text-muted-foreground/90 leading-relaxed text-base md:text-lg max-w-3xl">
              <span className="md:hidden">{mobilePreview}</span>
              <span className="hidden md:inline">{desktopPreview}</span>
            </p>

            {/* Clean tags */}
            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {article.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-muted/50 text-xs font-medium text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary border border-border/50 group-hover:border-primary/30"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    {tag}
                  </span>
                ))}
                {article.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/50 text-sm font-medium text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary border border-border/50 group-hover:border-primary/30"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    {tag}
                  </span>
                ))}
                {article.tags.length > 2 && (
                  <span className="md:hidden inline-flex items-center px-3.5 py-2 rounded-xl bg-muted/50 text-xs font-semibold text-muted-foreground group-hover:text-primary">
                    +{article.tags.length - 2}
                  </span>
                )}
                {article.tags.length > 4 && (
                  <span className="hidden md:inline-flex items-center px-4 py-2 rounded-xl bg-muted/50 text-sm font-semibold text-muted-foreground group-hover:text-primary">
                    +{article.tags.length - 4}
                  </span>
                )}
              </div>
            )}

              {/* Engagement metrics */}
              {article.engagement && (
                <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span>{article.engagement.likesCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{article.engagement.commentsCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{article.engagement.viewsCount}</span>
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
    </article>
    </Link>
  );
}