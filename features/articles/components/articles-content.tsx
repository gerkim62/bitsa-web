import { ArticleCard } from './article-card'
import { EmptyState } from './empty-state'
import { Article } from '../schemas/article'
import { PaginationMeta } from '@/shared/pagination/schema'
import Pagination from '@/shared/pagination/component'

interface ArticlesContentProps {
  articles: Article[]
  tab: 'all' | 'DRAFT' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED'
    paginationMeta: PaginationMeta
    searchParams: Record<string, string | string[] | undefined>
}

export function ArticlesContent({ articles, tab, paginationMeta, searchParams }: ArticlesContentProps) {
  if (articles.length === 0) {
    return <EmptyState status={tab} />
  }

  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} currentTab={tab} />
      ))}
          <Pagination {...paginationMeta} existingSearchParams={searchParams} />
    </div>
  )
}