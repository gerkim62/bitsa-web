import OverlayLoader from '@/components/overlay-loader';
import { Tabs } from '@/components/ui/tabs';
import AdminSidebar from '@/features/admin/components/admin-sidebar';
import AnnouncementsTab from '@/features/admin/components/announcements';
import LeadershipTab from '@/features/admin/components/leadership';
import ContactTab from '@/features/admin/components/contact';
import UsersTab from '@/features/admin/components/users-tab';
import ArticlesTab from '@/features/admin/components/articles-tab';
import ActivityLogsTab from '@/features/admin/components/activity-logs';
import EventsTab from '@/features/admin/components/events-tab';
import ImagesTab from '@/features/admin/components/images-tab';
import Overview from '@/features/admin/components/overview';
import { mutableTabs } from '@/features/admin/search-params/admin-search-params';
import { parseAsInteger, parseAsStringEnum } from 'nuqs/server';
import React, { Suspense } from 'react';
import { ThemeSwitcher } from "@/components/theme-switcher";
import { UserButton } from "@/features/auth/components/user-button";

const pageParser = parseAsInteger.withDefault(1);

export default async function AdminDashboard({
  searchParams
}: PageProps<"/admin">) {
  const adminTabParserServer =
    parseAsStringEnum(mutableTabs).withDefault('overview');

  const awaitedSearchParams = await searchParams;
  const activeTab = adminTabParserServer.parse(
    Array.isArray(awaitedSearchParams['tab'])
      ? awaitedSearchParams['tab'][0]
      : awaitedSearchParams['tab'] ?? 'overview'
  );

  const page = pageParser.parse(String(awaitedSearchParams['page'] || ''));

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-background">
      <Tabs
        value={activeTab || 'overview'}
        className="flex flex-row h-full w-full overflow-hidden"
      >
        <Suspense fallback={<OverlayLoader isLoading />}>
          <AdminSidebar />
        </Suspense>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden sm:-ml-2">
          <header className="bg-card border-b px-6 py-4 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-10" />
              <h2 className="text-lg max-w-[50vw] sm:text-xl font-semibold truncate">Admin Dashboard</h2>
            </div>
            <div className="flex items-center gap-2">
              <ThemeSwitcher />
              <UserButton />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto  p-3 sm:p-6 ">
            {/* Render only the active tab to prevent unnecessary fetches */}
            {activeTab === 'overview' && <Overview />}

            {activeTab === 'users' && (
              <UsersTab page={page || 1} searchParams={awaitedSearchParams} />
            )}

            {activeTab === 'articles' && (
              <ArticlesTab searchParams={awaitedSearchParams} />
            )}

            {activeTab === 'events' && (
              <EventsTab searchParams={awaitedSearchParams} />
            )}

            {activeTab === 'images' && (
              <ImagesTab searchParams={awaitedSearchParams} />
            )}

            {activeTab === 'announcements' && (
              <AnnouncementsTab
                page={page || 1}
                searchParams={awaitedSearchParams}
              />
            )}

            {activeTab === 'leadership' && (
              <LeadershipTab
                page={page || 1}
                searchParams={awaitedSearchParams}
              />
            )}

            {activeTab === 'contact' && <ContactTab />}

            {activeTab === 'activity-logs' && (
              <ActivityLogsTab
                page={page || 1}
                searchParams={awaitedSearchParams}
              />
            )}
          </main>
        </div>
      </Tabs>
    </div>
  );
}
