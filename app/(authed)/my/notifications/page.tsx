import { getNotifications } from "@/features/notifications/server/get-notifications";
import Pagination from "@/shared/pagination/component";
import { ErrorUI } from "@/components/error-ui";
import { formatDate } from "@/lib/formaters";
import { ArrowRight, Bell } from "lucide-react";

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
                        <div key={notification.id} className="p-6 border rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg mb-2">{notification.title}</h3>
                                    <p className="text-muted-foreground mb-3">{notification.message}</p>
                                    {notification.link && (
                                        <a 
                                            href={notification.link.isOutsideApp ? notification.link.url : notification.link.url} 
                                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
                                        >
                                            View Details
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="text-xs text-muted-foreground">
                                        {formatDate(new Date(notification.createdAt))}
                                    </span>
                                    {!notification.isRead && (
                                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <Pagination {...meta} existingSearchParams={params} />
        </div>
    );
}