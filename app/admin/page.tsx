import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { unauthorized } from "next/navigation";
import { AdminDashboard } from "@/features/admin/components/admin-dashboard";
import { AdminTabNavigation } from "@/features/admin/components/AdminTabNavigation";
import { getAnalyticsData } from "@/features/admin/server/get-analytics";
import { getUsers, getUserStats } from "@/features/admin/server/get-users";

type TabValue = 'overview' | 'users' | 'articles' | 'events' | 'announcements' | 'leadership' | 'contact'

export default async function AdminPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    const session = await getServerSessionWithCaching();

    if (!session || session.user.role !== "ADMIN") {
        // throw unauthorized();
    }

    const params = await searchParams;
    let activeTab: TabValue = 'overview';
    if (typeof params.tab === 'string') {
        const tab = params.tab;
        if (tab === 'overview') activeTab = 'overview';
        else if (tab === 'users') activeTab = 'users';
        else if (tab === 'articles') activeTab = 'articles';
        else if (tab === 'events') activeTab = 'events';
        else if (tab === 'announcements') activeTab = 'announcements';
        else if (tab === 'leadership') activeTab = 'leadership';
        else if (tab === 'contact') activeTab = 'contact';
    }

    const [analyticsData, usersResult, userStats] = await Promise.all([
        getAnalyticsData(),
        getUsers({ page: 1, limit: 10 }),
        getUserStats(),
    ]);

    return (
        <>
            <AdminTabNavigation />
            <AdminDashboard
                activeTab={activeTab}
                analyticsData={analyticsData}
                initialUsers={usersResult.users}
                userStats={userStats}
            />
        </>
    );
}