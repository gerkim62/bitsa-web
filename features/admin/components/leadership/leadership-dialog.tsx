import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { formatDateTime } from '@/lib/formaters';
import { Leadership } from '@/prisma/generated';
import { Calendar, Clock, Mail, Phone, User } from 'lucide-react';

interface LeadershipDialogProps {
    leadership: Leadership;
    children: React.ReactNode;
}

const LeadershipDialog = ({ leadership, children }: LeadershipDialogProps) => {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold leading-tight pr-8">
                        {leadership.name}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Role */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <span className="block text-sm text-muted-foreground uppercase tracking-wide font-medium">
                                Role
                            </span>
                            <span className="block text-lg font-semibold text-foreground">
                                {leadership.role}
                            </span>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                            Contact Information
                        </h3>
                        <div className="space-y-3">
                            {leadership.email && (
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Mail className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-muted-foreground">
                                            Email
                                        </span>
                                        <span className="block text-sm font-medium text-foreground">
                                            {leadership.email}
                                        </span>
                                    </div>
                                </div>
                            )}
                            {leadership.phone && (
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Phone className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-muted-foreground">
                                            Phone
                                        </span>
                                        <span className="block text-sm font-medium text-foreground">
                                            {leadership.phone}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Display Order */}
                    <div className="space-y-2">
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                            Display Settings
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            <span className="font-medium">Display Order:</span> {leadership.displayOrder}
                        </p>
                    </div>

                    {/* Metadata Section */}
                    <div className="space-y-3 py-4 border-y bg-muted/30">
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                            Metadata
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
                                    <Calendar className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                    <span className="block text-[10px] uppercase tracking-wide text-muted-foreground font-medium">
                                        Created
                                    </span>
                                    <span className="block text-sm font-medium text-foreground">
                                        {formatDateTime(leadership.createdAt)}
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
                                        {formatDateTime(leadership.updatedAt)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default LeadershipDialog;