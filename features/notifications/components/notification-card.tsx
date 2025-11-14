"use client";

import { markNotificationAsRead } from "@/features/notifications/actions/mark-as-read";
import { formatDate } from "@/lib/formaters";
import { useAction } from "next-safe-action/hooks";
import { ArrowRight } from "lucide-react";
import { useTransition } from "react";
import Link from "next/link";

interface NotificationCardProps {
    notification: {
        id: number;
        title: string;
        message: string;
        isRead: boolean;
        createdAt: Date;
        link?: {
            isOutsideApp: boolean;
            url: string;
        } | null;
    };
}

export function NotificationCard({ notification }: NotificationCardProps) {
    const [isPending, startTransition] = useTransition();
    const { execute } = useAction(markNotificationAsRead);

    const handleClick = () => {
        if (!notification.isRead) {
            startTransition(() => {
                execute({ notificationId: notification.id });
            });
        }
    };

    return (
        <div
            onClick={handleClick}
            className={`p-6 border rounded-xl bg-card shadow-sm hover:shadow-md transition-all cursor-pointer ${isPending ? "opacity-50" : ""
                } ${!notification.isRead ? "border-primary/20 bg-primary/5" : ""}`}
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{notification.title}</h3>
                    <p className="text-muted-foreground mb-3">{notification.message}</p>
                    {notification.link && (
                        <Link
                            href={notification.link.isOutsideApp ? notification.link.url : notification.link.url}
                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                            View Details
                            <ArrowRight className="w-4 h-4" />
                        </Link>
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
    );
}