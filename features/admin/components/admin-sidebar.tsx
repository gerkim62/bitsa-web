"use client";
import React, { useState } from 'react';
import { 
  Users, FileText, Calendar, Megaphone, 
  UserCog, Mail, BarChart3, Menu, X,
  ChevronRight, Home
} from 'lucide-react';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { parseAsStringEnum, useQueryState } from 'nuqs';

export default function AdminSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

    const [, setActiveTab] = useQueryState("tab", parseAsStringEnum(["overview", "users", "articles", "events", "announcements", "leadership", "contact", "analytics"]).withDefault("overview").withOptions({ history: "push", shallow: false }));

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'users', label: 'Manage Users', icon: Users },
    { id: 'articles', label: 'Articles', icon: FileText },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'leadership', label: 'Leadership', icon: UserCog },
    { id: 'contact', label: 'Contact Info', icon: Mail },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ] as const;

  return (
    <>
      {/* Toggle Button - positioned absolutely over content */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white hover:bg-gray-100 rounded-lg transition-colors shadow-md border"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-white border-r transition-all duration-300 overflow-hidden`}>
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">BITSA Admin</h1>
          <p className="text-sm text-gray-500 mt-1">Management Dashboard</p>
        </div>
        
        <nav className="p-4 space-y-1">
          <TabsList className="flex flex-col h-auto bg-transparent p-0 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <TabsTrigger
                      onClick={() => setActiveTab(item.id)}
                  key={item.id}
                  value={item.id}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors justify-start shadow-none data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:font-medium text-gray-700 bg-transparent hover:bg-gray-50"
                >
                  <Icon className="w-5 h-5" />
                  <span className="flex-1 text-left">{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-0 data-[state=active]:opacity-100" />
                </TabsTrigger>
              );
            })}
          </TabsList>
        </nav>
      </aside>
    </>
  );
}