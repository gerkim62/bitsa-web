"use client";
import React, { useState } from 'react';
import { 
  Users, FileText, Calendar, Megaphone, 
  UserCog, Mail, BarChart3, Menu, X,
  ChevronRight, Home
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentTab, setCurrentTab] = useState('overview');

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'articles', label: 'Articles', icon: FileText },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'leadership', label: 'Leadership', icon: UserCog },
    { id: 'contact', label: 'Contact Info', icon: Mail },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const ComingSoonPlaceholder = ({ title, description }) => (
    <Alert className="border-2 border-dashed">
      <AlertTitle className="text-lg font-semibold">{title}</AlertTitle>
      <AlertDescription className="mt-2 text-gray-600">
        {description}
        <div className="mt-4 inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          Coming Soon
        </div>
      </AlertDescription>
    </Alert>
  );

  const StatsCard = ({ title, value, icon: Icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="p-3 bg-blue-50 rounded-lg">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Tabs defaultValue="overview" className="flex h-full w-full" onValueChange={setCurrentTab}>
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-white border-r transition-all duration-300 overflow-hidden`}>
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold text-blue-600">BITSA Admin</h1>
            <p className="text-sm text-gray-500 mt-1">Management Dashboard</p>
          </div>
          
          <nav className="p-4 space-y-1">
            <TabsList className="flex flex-col h-auto bg-transparent p-0 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors justify-start shadow-none ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-gray-700 bg-transparent hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {isActive && <ChevronRight className="w-4 h-4" />}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-white border-b px-6 py-4 flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-xl font-semibold">
              {menuItems.find(item => item.id === currentTab)?.label}
            </h2>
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
              <ComingSoonPlaceholder
                title="Announcement Management"
                description="Create, edit, and delete announcements to keep members informed about important updates and information."
              />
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