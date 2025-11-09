import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  FileText,
  Megaphone,
  Calendar,
  Star,
  Clock
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type ActivityType =
  | "user_registered"
  | "article_published"
  | "article_pending_review"
  | "announcement_created"
  | "event_created"
  | "event_featured";

type Activity = {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: Date;
  user?: {
    name: string;
    email: string;
  };
};

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivity = ({ activities }: RecentActivityProps) => {
  const getActivityIcon = (type: ActivityType) => {
    switch (type) {
      case "user_registered":
        return <UserPlus className="h-4 w-4" />;
      case "article_published":
        return <FileText className="h-4 w-4" />;
      case "article_pending_review":
        return <FileText className="h-4 w-4" />;
      case "announcement_created":
        return <Megaphone className="h-4 w-4" />;
      case "event_created":
        return <Calendar className="h-4 w-4" />;
      case "event_featured":
        return <Star className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: ActivityType) => {
    switch (type) {
      case "user_registered":
        return "bg-blue-100 text-blue-800";
      case "article_published":
        return "bg-green-100 text-green-800";
      case "article_pending_review":
        return "bg-yellow-100 text-yellow-800";
      case "announcement_created":
        return "bg-purple-100 text-purple-800";
      case "event_created":
        return "bg-orange-100 text-orange-800";
      case "event_featured":
        return "bg-pink-100 text-pink-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity</p>
            <p className="text-sm">Activity from the last 7 days will appear here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className={getActivityColor(activity.type)}>
                  {activity.user ? getInitials(activity.user.name) : getActivityIcon(activity.type)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <Badge variant="secondary" className="text-xs">
                    {activity.type.replace("_", " ")}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground">
                  {activity.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                  {activity.user && (
                    <>
                      <span>•</span>
                      <span>{activity.user.name}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;