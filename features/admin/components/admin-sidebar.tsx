"use client";
import { cn } from '@/lib/utils';
import {
    Calendar,
    ChevronRight,
    FileText,
    Home,
    ImageIcon,
    Mail,
    Megaphone,
    Menu,
    UserCog,
    Users,
    X,
    Activity,
    ArrowLeft
} from 'lucide-react';
import { parseAsStringEnum, useQueryState } from 'nuqs';
import { useState, useTransition } from 'react';
import { AdminTab, mutableTabs } from '../search-params/admin-search-params';
import OverlayLoader from '@/components/overlay-loader';
import { useIsMobile } from '@/hooks/use-mobile';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AdminSidebar() {

    const [isPending, startTransition] = useTransition()
    const isMobile = useIsMobile();

    const adminTabParserClient =
        parseAsStringEnum(mutableTabs).withDefault("overview");


    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useQueryState("tab", adminTabParserClient.withOptions({ history: "push", shallow: false, startTransition }));

    const menuItems: { id: AdminTab; label: string; icon: React.ElementType }[]
        = [
        { id: 'overview', label: 'Overview', icon: Home },
        { id: 'users', label: 'Manage Users', icon: Users },
        { id: 'articles', label: 'Articles', icon: FileText },
        { id: 'events', label: 'Events', icon: Calendar },
            { id: 'images', label: 'Event Images', icon: ImageIcon },
        { id: 'announcements', label: 'Announcements', icon: Megaphone },
        { id: 'leadership', label: 'Leadership', icon: UserCog },
        { id: 'contact', label: 'Contact Info', icon: Mail },
            { id: 'activity-logs', label: 'Activity Logs', icon: Activity },
    ] as const;

    return (
        <>
            <OverlayLoader
                isLoading={isPending}
            />
            {/* Mobile Overlay */}
            {isMobile && (
                <div
                    className={cn(
                        "fixed inset-0 bg-black/60 z-40 transition-opacity duration-300",
                        sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    )}
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            {/* Toggle Button - positioned absolutely over content */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={cn("fixed top-3 z-50 p-2 bg-card hover:bg-muted rounded-lg transition-all duration-300 shadow-md border",
                    sidebarOpen ? (isMobile ? "left-[80vw] ml-2" : "left-[260px] ml-2") : "left-4"

                )}
            >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Sidebar */}
            <aside className={cn(
                "bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col whitespace-nowrap",
                isMobile ? "fixed left-0 top-0 h-full z-50" : "",
                sidebarOpen ? (isMobile ? "translate-x-0 w-[80vw]" : "w-64 opacity-100") : (isMobile ? "-translate-x-full" : "opacity-0 w-0")
            )}>
                <div className="px-6 py-3 border-b border-sidebar-border shrink-0">
                    <h1 className="text-2xl font-bold"> Admin Menu</h1>
                  
                </div>

                <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
                    <div className="flex flex-col space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = item.id === activeTab;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        if (isMobile) {
                                            setSidebarOpen(false);
                                        }
                                    }}
                                    className={cn(
                                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors justify-start",
                                        isActive ? "bg-primary text-primary-foreground font-medium" : "bg-transparent text-sidebar-foreground hover:bg-sidebar-accent"
                                    )}
                                >
                                    <Icon className={cn(
                                        "w-5 h-5 transition-colors",
                                        isActive ? "text-primary-foreground" : "text-sidebar-foreground"
                                    )} />
                                    <span className={cn(
                                        "flex-1 text-left transition-colors",
                                        isActive ? "text-primary-foreground font-medium" : "text-sidebar-foreground"
                                    )}>{item.label}</span>
                                    <ChevronRight className={cn(
                                        "w-4 h-4 transition-opacity",
                                        isActive ? "opacity-100" : "opacity-0"
                                    )} />
                                </button>
                            );
                        })}
                    </div>

                    {/* Exit Button */}
                    <div className="pt-4 border-t border-sidebar-border mt-4">
                        <Button variant="outline" size="sm" asChild className="w-full justify-start">
                            <Link href="/" className="flex items-center gap-3">
                                <ArrowLeft className="w-5 h-5" />
                                Exit to Home
                            </Link>
                        </Button>
                    </div>
                </nav>
            </aside>
        </>
    );
}