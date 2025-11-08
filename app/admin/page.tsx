import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { unauthorized } from "next/navigation";
import { AdminDashboard } from "@/features/admin/components/admin-dashboard";
import { getAnalyticsData } from "@/features/admin/server/get-analytics";
import { getUsers, getUserStats } from "@/features/admin/server/get-users";

export default async function AdminPage() {
    const session = await getServerSessionWithCaching();

    if (!session || session.user.role !== "ADMIN") {
        // throw unauthorized();
    }

    const [analyticsData, usersResult, userStats] = await Promise.all([
        getAnalyticsData(),
        getUsers({ page: 1, limit: 10 }),
        getUserStats(),
    ]);

    return (
        <AdminDashboard
            analyticsData={analyticsData}
            initialUsers={usersResult.users}
            initialTotal={usersResult.total}
            initialPage={usersResult.page}
            initialTotalPages={usersResult.totalPages}
            userStats={userStats}
        />
    );
}