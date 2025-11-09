

import OverlayLoader from '@/components/overlay-loader';
import {
  Alert,
  AlertDescription,
  AlertTitle
} from '@/components/ui/alert';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import AdminSidebar from '@/features/admin/components/admin-sidebar';
import AnnouncementsTab from '@/features/admin/components/announcements';
import { mutableTabs } from '@/features/admin/search-params/admin-search-params';

import {
  Calendar,
  FileText,
  Megaphone,
  Users
} from 'lucide-react';
import { parseAsInteger, parseAsStringEnum } from 'nuqs/server';
import React, { Suspense } from 'react';


const ComingSoonPlaceholder = ({ title, description }: { title: string; description: string }) => (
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

const StatsCard = ({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType }) => (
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

const pageParser = parseAsInteger.withDefault(1)

export default async function AdminDashboard(
  {
    searchParams
  }: PageProps<"/admin">
) {


   const adminTabParserServer =
    parseAsStringEnum(mutableTabs).withDefault("overview");

  const awaitedSearchParams = await searchParams
  const activeTab = adminTabParserServer.parse(
    Array.isArray(awaitedSearchParams["tab"])
      ? awaitedSearchParams["tab"][0]
      : awaitedSearchParams["tab"] ?? "overview"
  )


  const page = pageParser.parse(String(awaitedSearchParams["page"] || ""));

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-background">
      <Tabs value={activeTab || "overview"} className="flex flex-row h-full w-full overflow-hidden">
        <Suspense fallback={<OverlayLoader isLoading />}>
          <AdminSidebar />
        </Suspense>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-card border-b px-6 py-4 flex items-center gap-4 shrink-0">
            <div className="w-10"></div> {/* Spacer for toggle button */}
            <h2 className="text-xl font-semibold">Admin Dashboard</h2>
          </header>

          {/* Content Area */}
          <main className="flex-1 overflow-y-auto p-6">
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6 mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard title="Total Users" value="---" icon={Users} />
                <StatsCard title="Total Articles" value="---" icon={FileText} />
                <StatsCard title="Upcoming Events" value="---" icon={Calendar} />
                <StatsCard title="Active Announcements" value="---" icon={Megaphone} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ComingSoonPlaceholder
                  title="Recent Activity"
                  description="View recent user registrations, article submissions, and event updates."
                />
                <ComingSoonPlaceholder
                  title="Quick Actions"
                  description="Fast access to common administrative tasks and approvals."
                />
              </div>
            </TabsContent>

            {/* User Management Tab */}
            <TabsContent value="users" className="space-y-6 mt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatsCard title="Total Users" value="---" icon={Users} />
                <StatsCard title="Active Users" value="---" icon={Users} />
                <StatsCard title="New This Month" value="---" icon={Users} />
              </div>

              <ComingSoonPlaceholder
                title="User Management"
                description="Search users, manage roles (ADMIN ↔ REGULAR), view user statistics, and track new registrations over time."
              />
            </TabsContent>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-6 mt-0">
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
            </TabsContent>

            {/* Events Tab */}
            <TabsContent value="events" className="space-y-6 mt-0">
              <ComingSoonPlaceholder
                title="Event Management"
                description="Create, edit, and delete events. Upload/manage event banners and gallery images. Mark events as featured for homepage. Track attendee counts."
              />
            </TabsContent>

            {/* Announcements Tab */}
            <TabsContent value="announcements" className="space-y-6 mt-0">
              <AnnouncementsTab page={page || 1} searchParams={awaitedSearchParams} />
            </TabsContent>

            {/* Leadership Tab */}
            <TabsContent value="leadership" className="space-y-6 mt-0">
              <ComingSoonPlaceholder
                title="Leadership Team Management"
                description="Add, edit, and remove team members. Manage roles, contact information, and reorder display order for the leadership team."
              />
            </TabsContent>

            {/* Contact Tab */}
            <TabsContent value="contact" className="space-y-6 mt-0">
              <ComingSoonPlaceholder
                title="Contact Information"
                description="Update official emails, support emails, phone numbers, and office hours for the organization."
              />
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6 mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ComingSoonPlaceholder
                  title="Content Analytics"
                  description="View most popular articles, track views and engagement metrics across all content."
                />
                <ComingSoonPlaceholder
                  title="Event Analytics"
                  description="Track event attendance, view trends, and analyze event participation over time."
                />
              </div>
            </TabsContent>
          </main>
        </div>
      </Tabs>
    </div>
  );
}