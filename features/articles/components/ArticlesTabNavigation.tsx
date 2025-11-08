'use client'

import { useQueryState, parseAsStringEnum } from 'nuqs'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { useTransition } from 'react'
import OverlayLoader from '@/components/overlay-loader'

type TabValue = 'all' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED'

interface ArticlesTabNavigationProps {
  articleCounts: { all: number; PUBLISHED: number; PENDING_REVIEW: number; REJECTED: number }
}

export function ArticlesTabNavigation({ articleCounts }: ArticlesTabNavigationProps) {
    const [
        isPending, startTransition
    ] = useTransition()
  const [activeTab, setActiveTab] = useQueryState(
    'tab',
      parseAsStringEnum<TabValue>(['all', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']).withDefault('all').withOptions({ history: 'replace', shallow: false, startTransition })
  )

  const isValidTab = (value: string): value is TabValue => {
    return ['all', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED'].includes(value)
  }

  const handleTabChange = (value: string) => {
    if (isValidTab(value)) {
      setActiveTab(value)
    }
  }

  return (
      <>
          <OverlayLoader isLoading={isPending} />
    <Tabs value={activeTab} onValueChange={handleTabChange} className="mb-6">
      <TabsList>
        <TabsTrigger value="all">
          All Articles
          <Badge variant="secondary" className="ml-2">
            {articleCounts.all}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="PUBLISHED">
          Published
          <Badge variant="secondary" className="ml-2">
            {articleCounts.PUBLISHED}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="PENDING_REVIEW">
          Pending
          <Badge variant="secondary" className="ml-2">
            {articleCounts.PENDING_REVIEW}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="REJECTED">
          Rejected
          <Badge variant="secondary" className="ml-2">
            {articleCounts.REJECTED}
          </Badge>
        </TabsTrigger>
      </TabsList>
    </Tabs>
      </>
  )
}