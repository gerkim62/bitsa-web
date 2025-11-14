import { getNotifications } from "@/features/notifications/server/get-notifications";
import Pagination from "@/shared/pagination/component";
import { ErrorUI } from "@/components/error-ui";
import { NotificationCard } from "@/features/notifications/components/notification-card";
import { Bell } from "lucide-react";

export default async function NotificationsPage({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const params = await searchParams;
    const page = Number(params.page) || 1;

    const result = await getNotifications({ page, limit: 10 });

    if (!result.data?.success) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <h1 className="text-3xl font-bold mb-6">My Notifications</h1>
                <ErrorUI
                    title="Failed to load notifications"
                    subtitle="Please try refreshing the page"
                />
            </div>
        );
    }

    const { data: notifications, meta } = result.data.payload;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">My Notifications</h1>
            
            {notifications.length === 0 ? (
                <div className="text-center py-12">
                    <Bell className="w-16 h-16 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground text-lg">No notifications yet.</p>
                    <p className="text-sm text-muted-foreground mt-2">We&apos;ll notify you when something important happens.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {notifications.map((notification) => (
                        <NotificationCard key={notification.id} notification={notification} />
                    ))}
                </div>
            )}
            <Pagination {...meta} existingSearchParams={params} />
        </div>
    );
}