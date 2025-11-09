"use client";
import { cn } from '@/lib/utils';
import {
    Calendar,
    ChevronRight,
    FileText,
    Home,
    Mail,
    Megaphone,
    Menu,
    UserCog,
    Users,
    X
} from 'lucide-react';
import { useQueryState } from 'nuqs';
import { useState } from 'react';
import { adminTabParser } from '../search-params/admin-search-params';

export default function AdminSidebar() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useQueryState("tab", adminTabParser.withOptions({ history: "push", shallow: false }));

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: Home },
        { id: 'users', label: 'Manage Users', icon: Users },
        { id: 'articles', label: 'Articles', icon: FileText },
        { id: 'events', label: 'Events', icon: Calendar },
        { id: 'announcements', label: 'Announcements', icon: Megaphone },
        { id: 'leadership', label: 'Leadership', icon: UserCog },
        { id: 'contact', label: 'Contact Info', icon: Mail },
    ] as const;

    return (
        <>
            {/* Toggle Button - positioned absolutely over content */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={cn("fixed top-4 z-50 p-2 bg-card hover:bg-muted rounded-lg transition-colors shadow-md border",
                    sidebarOpen ? "left-[260px] ml-2" : "left-4"

                )}
            >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Sidebar */}
            <aside className={cn(
                "bg-sidebar border-r border-sidebar-border transition-all duration-300 overflow-hidden",
                sidebarOpen ? "w-64" : "w-0"
            )}>
                <div className="px-6 py-3 border-b border-sidebar-border">
                    <h1 className="text-2xl font-bold"> Admin Menu</h1>
                  
                </div>

                <nav className="p-4 space-y-1">
                    <div className="flex flex-col space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = item.id === activeTab;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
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
                </nav>
            </aside>
        </>
    );
}