"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { formatDistanceToNow } from 'date-fns';

type Announcement = {
    id: number;
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
};

type AnnouncementModalProps = {
    children: React.ReactNode;
    announcement: Announcement;
};

export function AnnouncementModal({ children, announcement }: AnnouncementModalProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl">{announcement.title}</DialogTitle>
                    <p className="text-sm text-muted-foreground">
                        Posted {formatDistanceToNow(new Date(announcement.createdAt), { addSuffix: true })}
                    </p>
                </DialogHeader>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                    <p className="whitespace-pre-wrap text-foreground leading-relaxed">
                        {announcement.content}
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
