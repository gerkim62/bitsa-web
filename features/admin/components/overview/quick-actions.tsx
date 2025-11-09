import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  FileText,
  Megaphone,
  Calendar,
  Crown,
  Phone,
  Settings
} from "lucide-react";
import Link from "next/link";

const QuickActions = () => {
  const actions = [
    {
      title: "Manage Users",
      description: "View and manage user accounts",
      icon: Users,
      href: "/admin?tab=users",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      title: "Create Article",
      description: "Write and publish new content",
      icon: FileText,
      href: "/write",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      title: "New Announcement",
      description: "Post important updates",
      icon: Megaphone,
      href: "/admin/announcements/new",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      title: "Add Event",
      description: "Create new events",
      icon: Calendar,
      href: "/admin/events/new",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
    {
      title: "Update Leadership",
      description: "Manage team members",
      icon: Crown,
      href: "/admin/leadership",
      color: "bg-yellow-50 hover:bg-yellow-100 text-yellow-700",
    },
    {
      title: "Contact Settings",
      description: "Update contact information",
      icon: Phone,
      href: "/admin/contact",
      color: "bg-red-50 hover:bg-red-100 text-red-700",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button
                variant="ghost"
                className={`h-auto p-4 justify-start ${action.color} transition-colors`}
              >
                <div className="flex items-start gap-3 w-full">
                  <action.icon className="h-5 w-5 mt-0.5 shrink-0" />
                  <div className="text-left">
                    <div className="font-medium text-sm">{action.title}</div>
                    <div className="text-xs opacity-80 mt-1">
                      {action.description}
                    </div>
                  </div>
                </div>
              </Button>
            </Link>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t">
          <Link href="/admin/settings">
            <Button variant="outline" className="w-full">
              <Settings className="h-4 w-4 mr-2" />
              System Settings
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;