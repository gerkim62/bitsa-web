import { ReactNode } from "react";
import {
    Credenza,
    CredenzaContent,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
    CredenzaBody,
} from "@/components/credenza";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, Mail } from "lucide-react";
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
      <Credenza>
          <CredenzaTrigger asChild>
        {children}
          </CredenzaTrigger>
          <CredenzaContent className="max-w-lg sm:max-w-xl">
              <CredenzaHeader className="pb-4">
                  <CredenzaTitle className="flex items-start gap-3 text-left">
                      <Avatar className="h-9 w-9 mt-0.5">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                {getInitials(activity.actor.name)}
              </AvatarFallback>
            </Avatar>
                      <div className="flex-1 text-left min-w-0">
                          <div className="text-base sm:text-lg font-semibold leading-tight text-foreground">
                              {activity.summary}
              </div>
                          <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                              {activity.actor.name}
                          </div>
                      </div>
                  </CredenzaTitle>
              </CredenzaHeader>

              <CredenzaBody className="space-y-4 pb-6 sm:pb-4">
                  <div className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
                      {activity.verbose}
          </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-muted-foreground pt-3 border-t border-border/50">
                      <div className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{activity.actor.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span>{formatDistanceToNow(activity.createdAt, { addSuffix: true })}</span>
                      </div>
                  </div>
              </CredenzaBody>
          </CredenzaContent>
      </Credenza>
  );
};

export default ActivityDetailsModal;