import {
    Credenza,
    CredenzaContent,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
    CredenzaBody,
} from '@/components/credenza';
import { formatDateTime } from '@/lib/formaters';
import { Announcement } from '@/prisma/generated';
import { Calendar, Clock } from 'lucide-react';



interface AnnouncementDialogProps {
    announcement: Announcement;
    children: React.ReactNode;
}

const AnnouncementDialog = ({ announcement, children }: AnnouncementDialogProps) => (
    <Credenza>
        <CredenzaTrigger asChild>
            {children}
        </CredenzaTrigger>
        <CredenzaContent className="max-h-[90vh] sm:h-auto sm:max-w-md">
            <CredenzaHeader>
                <CredenzaTitle>{announcement.title}</CredenzaTitle>
            </CredenzaHeader>
            <CredenzaBody className="flex-1 overflow-y-auto pb-6 sm:pb-0 space-y-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <div className="font-medium text-foreground">{announcement.title}</div>
                        <div className="text-sm text-muted-foreground">Announcement</div>
                    </div>
                </div>

                {/* Metadata Section */}
                <div className="flex flex-wrap gap-4 py-4 px-2 border-y bg-muted/30">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
                            <Calendar className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <span className="block text-[10px] uppercase tracking-wide text-muted-foreground font-medium">
                                Created
                            </span>
                            <span className="block text-sm font-medium text-foreground">
                                {formatDateTime(announcement.createdAt)}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
                            <Clock className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <span className="block text-[10px] uppercase tracking-wide text-muted-foreground font-medium">
                                Last Updated
                            </span>
                            <span className="block text-sm font-medium text-foreground">
                                {formatDateTime(announcement.updatedAt)}
                            </span>
                        </div>
                    </div>
                </div>

                <div>
                    <p className="text-sm font-medium mb-2">Content</p>
                    <div className="prose prose-sm max-w-none">
                        <p className="text-base text-foreground leading-relaxed whitespace-pre-wrap">
                            {announcement.content}
                        </p>
                    </div>
                </div>
            </CredenzaBody>
        </CredenzaContent>
    </Credenza>
);

export default AnnouncementDialog;