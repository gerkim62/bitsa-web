import { Badge } from "@/components/ui/badge";
import {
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

type TabValue = 'overview' | 'users' | 'articles' | 'events' | 'announcements' | 'leadership' | 'contact'

interface AdminDashboardProps {
    activeTab: TabValue;
    analyticsData: AnalyticsData;
    initialUsers: UserWithStats[];
    userStats: {
        totalUsers: number;
        adminUsers: number;
        regularUsers: number;
        verifiedUsers: number;
        recentRegistrations: number;
    };
}

export function AdminDashboard({
    activeTab,
    analyticsData,
    initialUsers,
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
                {activeTab === 'overview' && <AnalyticsDashboard data={analyticsData} />}
                {activeTab === 'users' && <UserManagement users={initialUsers} userStats={userStats} />}
                {activeTab === 'articles' && <ArticlesManagement />}
                {activeTab === 'events' && <EventsManagement />}
                {activeTab === 'announcements' && <AnnouncementsManagement />}
                {activeTab === 'leadership' && <LeadershipManagement />}
                {activeTab === 'contact' && <ContactManagement />}
            </div>
        </div>
    );
}