import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import ActivityDetailsModal from "../activity-logs/activity-log-details-modal";
import Link from "next/link";

type ActivityLog = {
  id: number;
  actorId: string;
  summary: string;
  verbose: string;
  createdAt: Date;
  updatedAt: Date;
  actor: {
    id: string;
    name: string;
    email: string;
  };
};

interface RecentActivityProps {
  activities: ActivityLog[];
}

const RecentActivity = ({ activities }: RecentActivityProps) => {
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
            <Link
              href="?tab=activity-logs"
              className="text-sm text-primary hover:underline uppercase ml-auto"
            >
              <span className="xs:hidden">ALL</span>
              <span className="hidden xs:inline">ALL ACTIVITIES</span>
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity</p>
            <p className="text-sm">Recent activity will appear here</p>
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
          <Link
            href="?tab=activity-logs"
            className="text-sm text-primary hover:underline uppercase ml-auto"
          >
            <span className="xs:hidden">ALL</span>
            <span className="hidden xs:inline">ALL ACTIVITIES</span>
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <ActivityDetailsModal key={activity.id} activityLog={activity}>
              <div className="flex items-start gap-3 cursor-pointer hover:bg-muted/50 p-2 rounded-md transition-colors">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-blue-100 text-blue-800">
                    {getInitials(activity.actor.name)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{activity.summary}</p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {formatDistanceToNow(activity.createdAt, { addSuffix: true })}
                    <span>•</span>
                    <span>By {activity.actor.name}</span>
                  </div>

                  <div className="text-xs text-primary hover:underline cursor-pointer font-medium uppercase">
                    MORE DETAILS
                  </div>
                </div>
              </div>
            </ActivityDetailsModal>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;