'use client'

import { useQueryState, parseAsStringEnum } from 'nuqs'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useTransition } from 'react'
import OverlayLoader from '@/components/overlay-loader'
import {
    BarChart3,
    Users,
    FileText,
    Calendar,
    Megaphone,
    Crown,
    Phone
} from "lucide-react";

type TabValue = 'overview' | 'users' | 'articles' | 'events' | 'announcements' | 'leadership' | 'contact'

export function AdminTabNavigation() {
    const [
        isPending, startTransition
    ] = useTransition()
  const [activeTab, setActiveTab] = useQueryState(
    'tab',
      parseAsStringEnum<TabValue>(['overview', 'users', 'articles', 'events', 'announcements', 'leadership', 'contact']).withDefault('overview').withOptions({ history: 'replace', shallow: false, startTransition })
  )

  const isValidTab = (value: string): value is TabValue => {
    return ['overview', 'users', 'articles', 'events', 'announcements', 'leadership', 'contact'].includes(value)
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
      <TabsList className="grid w-full grid-cols-7">
        <TabsTrigger value="overview" className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="users" className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          Users
        </TabsTrigger>
        <TabsTrigger value="articles" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Articles
        </TabsTrigger>
        <TabsTrigger value="events" className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Events
        </TabsTrigger>
        <TabsTrigger value="announcements" className="flex items-center gap-2">
          <Megaphone className="h-4 w-4" />
          Announcements
        </TabsTrigger>
        <TabsTrigger value="leadership" className="flex items-center gap-2">
          <Crown className="h-4 w-4" />
          Leadership
        </TabsTrigger>
        <TabsTrigger value="contact" className="flex items-center gap-2">
          <Phone className="h-4 w-4" />
          Contact
        </TabsTrigger>
      </TabsList>
    </Tabs>
      </>
  )
}