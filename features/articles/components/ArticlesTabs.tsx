'use client'

import { useQueryState, parseAsStringEnum } from 'nuqs'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ArticleCard } from './ArticleCard'
import { EmptyState } from './EmptyState'
import { Article } from '../schemas/article'

type TabValue = 'all' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED'

interface ArticlesTabsProps {
    articles: Article[]
}

export function ArticlesTabs({ articles }: ArticlesTabsProps) {
    const [activeTab, setActiveTab] = useQueryState(
        'tab',
        parseAsStringEnum<TabValue>(['all', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']).withDefault('all')
    )

    const isValidTab = (value: string): value is TabValue => {
        return ['all', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED'].includes(value)
    }

    const handleTabChange = (value: string) => {
        if (isValidTab(value)) {
            setActiveTab(value)
        }
    }

    const filterArticles = (status: Article['status'] | 'all') => {
        if (status === 'all') return articles
        return articles.filter(a => a.status === status)
    }

    return (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
            <TabsList>
                <TabsTrigger value="all">
                    All Articles
                    <Badge variant="secondary" className="ml-2">
                        {articles.length}
                    </Badge>
                </TabsTrigger>
                <TabsTrigger value="PUBLISHED">
                    Published
                    <Badge variant="secondary" className="ml-2">
                        {filterArticles('PUBLISHED').length}
                    </Badge>
                </TabsTrigger>
                <TabsTrigger value="PENDING_REVIEW">
                    Pending
                    <Badge variant="secondary" className="ml-2">
                        {filterArticles('PENDING_REVIEW').length}
                    </Badge>
                </TabsTrigger>
                <TabsTrigger value="REJECTED">
                    Rejected
                    <Badge variant="secondary" className="ml-2">
                        {filterArticles('REJECTED').length}
                    </Badge>
                </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
                {articles.length === 0 ? (
                    <EmptyState status="all" />
                ) : (
                    articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))
                )}
            </TabsContent>

            <TabsContent value="PUBLISHED" className="space-y-4">
                {filterArticles('PUBLISHED').length === 0 ? (
                    <EmptyState status="PUBLISHED" />
                ) : (
                    filterArticles('PUBLISHED').map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))
                )}
            </TabsContent>

            <TabsContent value="PENDING_REVIEW" className="space-y-4">
                {filterArticles('PENDING_REVIEW').length === 0 ? (
                    <EmptyState status="PENDING_REVIEW" />
                ) : (
                    filterArticles('PENDING_REVIEW').map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))
                )}
            </TabsContent>

            <TabsContent value="REJECTED" className="space-y-4">
                {filterArticles('REJECTED').length === 0 ? (
                    <EmptyState status="REJECTED" />
                ) : (
                    filterArticles('REJECTED').map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))
                )}
            </TabsContent>
        </Tabs>
    )
}