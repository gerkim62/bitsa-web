'use client'

import { useQueryState, parseAsStringEnum, parseAsInteger } from 'nuqs'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { useTransition } from 'react'
import OverlayLoader from '@/components/overlay-loader'

type TabValue = 'all' | 'DRAFT' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED'

interface ArticlesTabNavigationProps {
  articleCounts: { all: number; DRAFT: number; PUBLISHED: number; PENDING_REVIEW: number; REJECTED: number }
}

export function ArticlesTabNavigation({ articleCounts }: ArticlesTabNavigationProps) {
    const [
        isPending, startTransition
    ] = useTransition()
  const [activeTab, setActiveTab] = useQueryState(
    'tab',
      parseAsStringEnum<TabValue>(['all', 'DRAFT', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED']).withDefault('all').withOptions({ history: 'replace', shallow: false, startTransition })
  )

  // keep page in sync so when the tab changes we reset pagination back to page 1
  const [, setPage] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ history: 'replace', shallow: false, startTransition })
  )

  const isValidTab = (value: string): value is TabValue => {
    return ['all', 'DRAFT', 'PUBLISHED', 'PENDING_REVIEW', 'REJECTED'].includes(value)
  }

  const handleTabChange = (value: string) => {
    if (isValidTab(value)) {
      setActiveTab(value)
      // reset page to 1 whenever the tab changes
      setPage(1)
    }
  }

  return (
      <>
          <OverlayLoader isLoading={isPending} />
    <Tabs value={activeTab} onValueChange={handleTabChange} className="mb-6">
        <TabsList className="w-full grid grid-cols-2 gap-2 h-auto sm:flex sm:gap-2 sm:h-auto">
          <TabsTrigger value="all" className="w-full">
          All Articles
          <Badge variant="secondary" className="ml-2">
            {articleCounts.all}
          </Badge>
        </TabsTrigger>
          <TabsTrigger value="DRAFT" className="w-full">
          Drafts
          <Badge variant="secondary" className="ml-2">
            {articleCounts.DRAFT}
          </Badge>
        </TabsTrigger>
          <TabsTrigger value="PUBLISHED" className="w-full">
          Published
          <Badge variant="secondary" className="ml-2">
            {articleCounts.PUBLISHED}
          </Badge>
        </TabsTrigger>
          <TabsTrigger value="PENDING_REVIEW" className="w-full">
          Pending
          <Badge variant="secondary" className="ml-2">
            {articleCounts.PENDING_REVIEW}
          </Badge>
        </TabsTrigger>
          <TabsTrigger value="REJECTED" className="w-full">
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