import { Search } from "lucide-react";
import type { Article } from "../schemas/article";
import { ArticleCard } from "./article-card";

interface BlogListProps {
  articles: Article[];
  searchQuery?: string;
}

export function BlogList({ articles, searchQuery }: BlogListProps) {
  if (articles.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[300px] md:min-h-[400px] px-4">
        <div className="text-center space-y-3 md:space-y-4 max-w-lg">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl bg-gradient-to-br from-muted to-muted/50 shadow-inner">
            <Search className="w-8 h-8 md:w-10 md:h-10 text-muted-foreground/60" />
          </div>
          <div className="space-y-1.5 md:space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
              {searchQuery ? "No articles found" : "No articles yet"}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed px-2">
              {searchQuery
                ? `We couldn't find any articles matching "${searchQuery}". Try adjusting your search terms.`
                : "Our blog is coming soon. Check back for insightful articles and updates."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 md:space-y-4 px-3 md:px-4">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
