"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
    Users,
    FileText,
    Calendar,
    Megaphone,
    Crown,
    Phone,
    BarChart3,
    Shield
} from "lucide-react";
import { UserManagement } from "./user-management";
import { ArticlesManagement } from "./articles-management";
import { EventsManagement } from "./events-management";
import { AnnouncementsManagement } from "./announcements-management";
import { LeadershipManagement } from "./leadership-management";
import { ContactManagement } from "./contact-management";
import { AnalyticsDashboard } from "./analytics-dashboard";
import { AnalyticsData } from "../server/get-analytics";
import { UserWithStats } from "../server/get-users";

interface AdminDashboardProps {
    analyticsData: AnalyticsData;
    initialUsers: UserWithStats[];
    initialTotal: number;
    initialPage: number;
    initialTotalPages: number;
    userStats: {
        totalUsers: number;
        adminUsers: number;
        regularUsers: number;
        verifiedUsers: number;
        recentRegistrations: number;
    };
}

export function AdminDashboard({
    analyticsData,
    initialUsers,
    initialTotal,
    initialPage,
    initialTotalPages,
    userStats
}: AdminDashboardProps) {
    return (
        <div className="min-h-screen bg-background">
            <div className="container max-w-7xl mx-auto py-8 px-4">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-primary/10">
                            <Shield className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
                            <p className="text-muted-foreground">Manage users, content, and system settings</p>
                        </div>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                        Administrator Access
                    </Badge>
                </div>

                {/* Main Dashboard */}
                <Tabs defaultValue="overview" className="space-y-6">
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

                    <TabsContent value="overview">
                        <AnalyticsDashboard data={analyticsData} />
                    </TabsContent>

                    <TabsContent value="users">
                        <UserManagement
                            users={initialUsers}
                            userStats={userStats}
                        />
                    </TabsContent>

                    <TabsContent value="articles">
                        <ArticlesManagement />
                    </TabsContent>

                    <TabsContent value="events">
                        <EventsManagement />
                    </TabsContent>

                    <TabsContent value="announcements">
                        <AnnouncementsManagement />
                    </TabsContent>

                    <TabsContent value="leadership">
                        <LeadershipManagement />
                    </TabsContent>

                    <TabsContent value="contact">
                        <ContactManagement />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}