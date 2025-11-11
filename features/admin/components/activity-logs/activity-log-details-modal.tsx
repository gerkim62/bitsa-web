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

interface ActivityLog {
    id: number;
    verbose: string;
    summary: string;
    createdAt: Date;
    updatedAt: Date;
    actor: {
        id: string;
        name: string;
        email: string;
    };
}

interface ActivityLogDetailsModalProps {
    activityLog: ActivityLog;
    children: ReactNode;
}

const ActivityLogDetailsModal = ({ activityLog, children }: ActivityLogDetailsModalProps) => {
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
                                {getInitials(activityLog.actor.name)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 text-left min-w-0">
                            <div className="text-base sm:text-lg font-semibold leading-tight text-foreground">
                                {activityLog.summary}
                            </div>
                            <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                                By {activityLog.actor.name} • {activityLog.actor.email}
                            </div>
                        </div>
                    </CredenzaTitle>
                </CredenzaHeader>

                <CredenzaBody className="space-y-4 pb-6 sm:pb-4">
                    <div className="bg-muted/30 border border-border/50 rounded-lg p-4 font-mono text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap overflow-x-auto max-h-96 overflow-y-auto">
                        <div className="text-muted-foreground/70 text-xs mb-2 font-sans font-medium uppercase tracking-wide">
                            Activity Details
                        </div>
                        {activityLog.verbose}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-muted-foreground pt-3 border-t border-border/50">
                        <div className="flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{activityLog.actor.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            <span>{formatDistanceToNow(activityLog.createdAt, { addSuffix: true })}</span>
                        </div>
                    </div>
                </CredenzaBody>
            </CredenzaContent>
        </Credenza>
    );
};

export default ActivityLogDetailsModal;