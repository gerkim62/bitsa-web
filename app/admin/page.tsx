import OverlayLoader from '@/components/overlay-loader';
import {
  Alert,
  AlertDescription,
  AlertTitle
} from '@/components/ui/alert';
import { Tabs } from '@/components/ui/tabs';
import AdminSidebar from '@/features/admin/components/admin-sidebar';
import AnnouncementsTab from '@/features/admin/components/announcements';
import LeadershipTab from '@/features/admin/components/leadership';
import ContactTab from '@/features/admin/components/contact';
import UsersTab from '@/features/admin/components/users-tab';
import ActivityLogsTab from '@/features/admin/components/activity-logs';
import Overview from '@/features/admin/components/overview';
import { mutableTabs } from '@/features/admin/search-params/admin-search-params';
import { FileText } from 'lucide-react';
import { parseAsInteger, parseAsStringEnum } from 'nuqs/server';
import React, { Suspense } from 'react';
import { ThemeSwitcher } from "@/components/theme-switcher";
import { UserButton } from "@/features/auth/components/user-button";

const ComingSoonPlaceholder = ({
  title,
  description
}: {
  title: string;
  description: string;
}) => (
  <Alert className="border-2 border-dashed">
    <AlertTitle className="text-lg font-semibold">{title}</AlertTitle>
    <AlertDescription className="mt-2 text-muted-foreground">
      {description}
      <div className="mt-4 inline-block px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-medium">
        Coming Soon
      </div>
    </AlertDescription>
  </Alert>
);

const StatsCard = ({
  title,
  value,
  icon: Icon
}: {
  title: string;
  value: string;
  icon: React.ElementType;
}) => (
  <div className="bg-card p-6 rounded-lg shadow-sm border">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="p-3 bg-accent rounded-lg">
        <Icon className="w-6 h-6 text-accent-foreground" />
      </div>
    </div>
  </div>
);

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
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-card border-b px-6 py-4 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-10" />
              <h2 className="text-xl font-semibold">Admin Dashboard</h2>
            </div>
            <div className="flex items-center gap-2">
              <ThemeSwitcher />
              <UserButton />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            {/* Render only the active tab to prevent unnecessary fetches */}
            {activeTab === 'overview' && <Overview />}

            {activeTab === 'users' && (
              <UsersTab page={page || 1} searchParams={awaitedSearchParams} />
            )}

            {activeTab === 'articles' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatsCard title="Published" value="---" icon={FileText} />
                  <StatsCard title="Pending Review" value="---" icon={FileText} />
                  <StatsCard title="Rejected" value="---" icon={FileText} />
                </div>

                <div className="space-y-4">
                  <ComingSoonPlaceholder
                    title="Review Queue"
                    description="Articles pending review with PENDING_REVIEW status. Approve or reject submissions."
                  />
                  <ComingSoonPlaceholder
                    title="Published Articles"
                    description="View and manage all published content with analytics (views per article, engagement metrics)."
                  />
                </div>
              </>
            )}

            {activeTab === 'events' && (
              <ComingSoonPlaceholder
                title="Event Management"
                description="Create, edit, and delete events. Upload/manage event banners and gallery images. Mark events as featured for homepage. Track attendee counts."
              />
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
