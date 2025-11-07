"use client";

import {
    Credenza,
    CredenzaContent,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
} from '@/components/credenza';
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
        <Credenza>
            <CredenzaTrigger asChild>
                {children}
            </CredenzaTrigger>
            <CredenzaContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 gap-0">
                <CredenzaHeader className="px-6 py-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10 space-y-1">
                    <CredenzaTitle className="text-xl font-semibold leading-tight pr-8">
                        {announcement.title}
                    </CredenzaTitle>
                    <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(announcement.createdAt), { addSuffix: true })}
                    </p>
                </CredenzaHeader>
                
                <div className="overflow-y-auto px-6 py-5 flex-1">
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                        <p className="whitespace-pre-wrap text-foreground/90 leading-relaxed text-[15px]">
                            {announcement.content}
                        </p>
                    </div>
                </div>
            </CredenzaContent>
        </Credenza>
    );
}