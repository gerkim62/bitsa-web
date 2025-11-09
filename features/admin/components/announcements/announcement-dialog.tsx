import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { formatDateTime } from '@/lib/formaters';
import { Announcement } from '@/prisma/generated';
import { Calendar, Clock } from 'lucide-react';



interface AnnouncementDialogProps {
    announcement: Announcement;
    children: React.ReactNode;
}

const AnnouncementDialog = ({ announcement, children }: AnnouncementDialogProps) => {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold leading-tight pr-8">
                        {announcement.title}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Metadata Section */}
                    <div className="flex flex-wrap gap-4 py-4 border-y bg-muted/30">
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

                    {/* Content Section */}
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                            Announcement Details
                        </h3>
                        <div className="prose prose-sm max-w-none">
                            <p className="text-base text-foreground leading-relaxed whitespace-pre-wrap">
                                {announcement.content}
                            </p>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AnnouncementDialog;