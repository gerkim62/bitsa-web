import { ArticleCard } from './ArticleCard'
import { EmptyState } from './EmptyState'
import { Article } from '../schemas/article'

interface ArticlesContentProps {
  articles: Article[]
  tab: 'all' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED'
}

export function ArticlesContent({ articles, tab }: ArticlesContentProps) {
  if (articles.length === 0) {
    return <EmptyState status={tab} />
  }

  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}