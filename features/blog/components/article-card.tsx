import { formatDate } from "@/lib/formaters";
import { Article } from "@/prisma/generated";
import { ArrowRight, Calendar, Tag } from "lucide-react";

interface ArticleCardProps {
  article: Article;
}
export function ArticleCard({ article }: ArticleCardProps) {
  const mobilePreview = article.body.slice(0, 60) + (article.body.length > 60 ? "..." : "");
  const desktopPreview = article.body.slice(0, 200) + (article.body.length > 200 ? "..." : "");

  return (
    <article className="group cursor-pointer">
      <div className="relative bg-card rounded-xl md:rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
        {/* Decorative gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative p-4 md:p-5">
          {/* Metadata bar - horizontal flow */}
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="w-3 h-3 md:w-3.5 md:h-3.5" />
                <time className="font-medium">{formatDate(article.createdAt)}</time>
              </div>
            </div>

            {/* Arrow button on the right */}
            <div className="flex-shrink-0">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-muted/30 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:scale-110 group-hover:rotate-[-4deg]">
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-muted-foreground transition-colors duration-300 group-hover:text-primary-foreground group-hover:translate-x-1" />
              </div>
            </div>
          </div>

          {/* Main content area with constrained width for readability */}
          <div className="max-w-4xl">
            {/* Title */}
            <h3 className="text-lg md:text-xl font-bold text-foreground leading-tight mb-2 group-hover:text-primary transition-colors duration-300">
              {article.title}
            </h3>

            {/* Preview text with better line height */}
            <p className="text-muted-foreground leading-relaxed text-sm mb-3">
              <span className="md:hidden">{mobilePreview}</span>
              <span className="hidden md:inline">{desktopPreview}</span>
            </p>

            {/* Tags at the bottom - fewer on mobile */}
            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {article.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="md:hidden inline-flex items-center gap-1 px-2 py-1 rounded-md bg-muted/40 text-xs font-medium text-muted-foreground transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary border border-transparent group-hover:border-primary/20"
                  >
                    <Tag className="w-2.5 h-2.5" />
                    {tag}
                  </span>
                ))}
                {article.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted/40 text-xs font-medium text-muted-foreground transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary border border-transparent group-hover:border-primary/20"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
                {article.tags.length > 2 && (
                  <span className="md:hidden inline-flex items-center px-2 py-1 rounded-md bg-muted/40 text-xs font-medium text-muted-foreground">
                    +{article.tags.length - 2}
                  </span>
                )}
                {article.tags.length > 4 && (
                  <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-lg bg-muted/40 text-xs font-medium text-muted-foreground">
                    +{article.tags.length - 4}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}