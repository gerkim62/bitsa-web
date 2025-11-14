"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import Link from "next/link";
import { getNotificationBadgeCount } from "@/features/notifications/actions/get-badge-count";
import { cn } from "@/lib/utils";

interface NotificationBadgeProps {
    className?: string;
}

export function NotificationBadge({ className }: NotificationBadgeProps) {
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        const fetchBadgeCount = async () => {
            try {
                const result = await getNotificationBadgeCount();
                if (result.data && result.data.success && result.data.payload) {
                    setCount(result.data.payload.count);
                }
            } catch (error) {
                console.error("Failed to fetch badge count:", error);
            }
        };

        fetchBadgeCount();

      
    }, []);

    return (
        <Link href="/my/notifications" className={cn("relative p-2 rounded-full hover:bg-accent transition-colors", className)}>
            <Bell className="h-5 w-5" />
            {count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground shadow-lg animate-in zoom-in-50 duration-300">
                    {count > 99 ? "99+" : count}
                </span>
            )}
        </Link>
    );
}