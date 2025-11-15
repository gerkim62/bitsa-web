"use client";

import { markNotificationAsRead } from "@/features/notifications/actions/mark-as-read";
import { formatDateTime } from "@/lib/formaters";
import { useAction } from "next-safe-action/hooks";
import { ArrowRight, Bell } from "lucide-react";
import { useTransition } from "react";
import Link from "next/link";

interface NotificationCardProps {
    notification: {
        id: number;
        title: string;
        message: string;
        isRead: boolean;
        viewed: boolean;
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

    const cardContent = (
        <div
            onClick={handleClick}
            className={`group relative p-6 border rounded-2xl bg-card shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden ${isPending ? "opacity-50 scale-[0.98]" : ""
                } ${!notification.isRead
                    ? "border-primary/30 bg-linear-to-br from-primary/8 via-primary/4 to-transparent"
                    : "hover:border-primary/20"
                } ${notification.link ? "hover:border-primary/40 hover:shadow-primary/10" : ""
                }`}
        >
            {/* Subtle gradient overlay on hover */}
            <div className="absolute inset-0 bg-linear-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Unread indicator accent line */}
            {!notification.isRead && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary via-primary/70 to-primary/40 rounded-l-2xl" />
            )}

            {/* Link indicator corner accent */}
            {notification.link && (
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                    <div className="absolute top-0 right-0 w-12 h-12 bg-primary/10 transform rotate-45 translate-x-6 -translate-y-6 group-hover:bg-primary/20 transition-colors duration-300" />
                    <ArrowRight className="absolute top-2 right-2 w-3.5 h-3.5 text-primary/60 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
            )}

            <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3 mb-3">
                        {/* Icon container with subtle pulse for unread */}
                        <div className={`shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center ${!notification.isRead ? "ring-2 ring-primary/20" : ""
                            }`}>
                            <Bell className={`w-5 h-5 text-primary ${!notification.isRead ? "animate-pulse" : ""
                                }`} />
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg mb-1 text-foreground group-hover:text-primary transition-colors duration-200">
                                {notification.title}
                            </h3>
                        </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-3 sm:mb-0 sm:pl-13">
                        {notification.message}
                    </p>

                    {/* Date and unread indicator for mobile - bottom aligned */}
                    <div className="flex items-center justify-between sm:hidden">
                        <span className="text-xs text-muted-foreground font-medium px-2.5 py-1 rounded-lg bg-muted/50">
                            {formatDateTime(new Date(notification.createdAt))}
                        </span>
                        {!notification.isRead && (
                            <div className="relative">
                                <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-lg shadow-primary/50" />
                                <div className="absolute inset-0 w-2.5 h-2.5 bg-primary rounded-full animate-ping opacity-75" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Date and unread indicator for desktop - right aligned */}
                <div className="hidden sm:flex flex-col items-end gap-3 shrink-0">
                    <span className="text-xs text-muted-foreground font-medium px-2.5 py-1 rounded-lg bg-muted/50">
                        {formatDateTime(new Date(notification.createdAt))}
                    </span>
                    {!notification.isRead && (
                        <div className="relative">
                            <div className="w-2.5 h-2.5 bg-primary rounded-full shadow-lg shadow-primary/50" />
                            <div className="absolute inset-0 w-2.5 h-2.5 bg-primary rounded-full animate-ping opacity-75" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    if (notification.link) {
        return (
            <Link
                href={notification.link.url}
                target={notification.link.isOutsideApp ? "_blank" : undefined}
                rel={notification.link.isOutsideApp ? "noopener noreferrer" : undefined}
                className="block mb-4 last:mb-0"
            >
                {cardContent}
            </Link>
        );
    }

    return <div className="mb-4 last:mb-0">{cardContent}</div>;

}