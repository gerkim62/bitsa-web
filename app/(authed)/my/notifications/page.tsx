import { getNotifications } from "@/features/notifications/server/get-notifications";

export default async function NotificationsPage() {
    const result = await getNotifications();
    
    if (!result.data?.success) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <h1 className="text-3xl font-bold mb-6">My Notifications</h1>
                <p className="text-muted-foreground">Failed to load notifications.</p>
            </div>
        );
    }

    const notifications = result.data.payload;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">My Notifications</h1>
            
            {notifications.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-6xl mb-4">🔔</div>
                    <p className="text-muted-foreground text-lg">No notifications yet.</p>
                    <p className="text-sm text-muted-foreground mt-2">We'll notify you when something important happens.</p>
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
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </a>
                                    )}
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="text-xs text-muted-foreground">
                                        {new Date(notification.createdAt).toLocaleDateString()}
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
        </div>
    );
}