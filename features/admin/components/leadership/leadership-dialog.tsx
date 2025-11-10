import {
    Credenza,
    CredenzaContent,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
    CredenzaBody,
} from '@/components/credenza';
import { formatDateTime } from '@/lib/formaters';
import { Leadership } from '@/prisma/generated';
import { Mail, Phone, User, Calendar, Clock } from 'lucide-react';

interface LeadershipDialogProps {
    leadership: Leadership;
    children: React.ReactNode;
}

const LeadershipDialog = ({ leadership, children }: LeadershipDialogProps) => (
    <Credenza>
        <CredenzaTrigger asChild>
            {children}
        </CredenzaTrigger>
        <CredenzaContent className="max-h-[90vh] sm:h-auto sm:max-w-md">
            <CredenzaHeader>
                <CredenzaTitle className=''>
                    Leadership Member
                </CredenzaTitle>
            </CredenzaHeader>
            <CredenzaBody className="flex-1 overflow-y-auto pb-6 sm:pb-0 space-y-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <div className="font-medium text-foreground">{leadership.name}</div>
                        <div className="text-sm text-muted-foreground">{leadership.role}</div>
                    </div>
                </div>

                {leadership.email && (
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <div className="font-medium text-foreground">{leadership.email}</div>
                            <div className="text-sm text-muted-foreground">Email</div>
                        </div>
                    </div>
                )}

                {leadership.phone && (
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <div className="font-medium text-foreground">{leadership.phone}</div>
                            <div className="text-sm text-muted-foreground">Phone</div>
                        </div>
                    </div>
                )}

                <div>
                    <p className="text-sm font-medium mb-1">Display Order</p>
                    <p className="text-lg font-semibold">{leadership.displayOrder}</p>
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
            </CredenzaBody>
        </CredenzaContent>
    </Credenza>
);

export default LeadershipDialog;