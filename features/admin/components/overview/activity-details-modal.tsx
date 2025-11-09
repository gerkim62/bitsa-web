import { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { formatDateTime } from "@/lib/formaters";

type ActivityLog = {
  id: number;
  actorId: string;
  summary: string;
  verbose: string;
  createdAt: Date;
  updatedAt: Date;
  actor: {
    name: string;
    email: string;
  };
};

interface ActivityDetailsModalProps {
  activity: ActivityLog;
  children: ReactNode;
}

const ActivityDetailsModal = ({ activity, children }: ActivityDetailsModalProps) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-blue-100 text-blue-800">
                {getInitials(activity.actor.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="text-lg font-semibold">{activity.summary}</div>
              <div className="text-sm text-muted-foreground">
                by {activity.actor.name}
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Details</h4>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap bg-muted p-3 rounded-md">
              {activity.verbose}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Activity ID:</span>
              <p className="text-muted-foreground">{activity.id}</p>
            </div>
            <div>
              <span className="font-medium">Actor ID:</span>
              <p className="text-muted-foreground">{activity.actorId}</p>
            </div>
            <div>
              <span className="font-medium">Created:</span>
              <p className="text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatDateTime(activity.createdAt)}
              </p>
            </div>
            <div>
              <span className="font-medium">Last Updated:</span>
              <p className="text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatDateTime(activity.updatedAt)}
              </p>
            </div>
          </div>

          <div>
            <span className="font-medium">Time Ago:</span>
            <p className="text-muted-foreground">
              {formatDistanceToNow(activity.createdAt, { addSuffix: true })}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ActivityDetailsModal;