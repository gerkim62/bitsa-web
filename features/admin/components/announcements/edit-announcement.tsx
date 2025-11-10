"use client";

import { Button } from '@/components/ui/button';
import {
    Credenza,
    CredenzaBody,
    CredenzaClose,
    CredenzaContent,
    CredenzaDescription,
    CredenzaFooter,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
} from '@/components/credenza';
import { Input } from '@/components/ui/input';
import { LoadingSwap } from '@/components/ui/loading-swap';
import { useAction } from 'next-safe-action/hooks';
import { editAnnouncementAction } from '@/features/admin/actions/announcements/edit-announcement';
import { editAnnouncementSchema } from '@/features/admin/schemas/announcement';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { ReactNode } from 'react';

interface EditAnnouncementDialogProps {
    announcement: {
        id: number;
        title: string;
        content: string;
    };
    children: ReactNode;
}

const EditAnnouncementDialog = ({ announcement, children }: EditAnnouncementDialogProps) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof editAnnouncementSchema>>({
        resolver: zodResolver(editAnnouncementSchema),
        defaultValues: {
            id: announcement.id,
            title: announcement.title,
            content: announcement.content,
        },
    });

    const { execute, isPending } = useAction(editAnnouncementAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message || 'Announcement updated successfully');
                setOpen(false);
            } else {
                toast.error(data?.message || 'Failed to update announcement');
            }
        },
        onError: (result) => {
            toast.error(result.error?.serverError || 'Failed to update announcement');
        },
    });

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);
        if (newOpen) {
            form.reset({
                id: announcement.id,
                title: announcement.title,
                content: announcement.content,
            });
        }
    };

    const onSubmit = (values: z.infer<typeof editAnnouncementSchema>) => {
        execute(values);
    };

    return (
        <Credenza open={open} onOpenChange={handleOpenChange}>
            <CredenzaTrigger asChild>
                {children}
            </CredenzaTrigger>
            <CredenzaContent className="max-w-2xl">
                <CredenzaHeader>
                    <CredenzaTitle className="text-xl sm:text-2xl">
                        Edit Announcement
                    </CredenzaTitle>
                    <CredenzaDescription>
                        Make changes to your announcement here.
                    </CredenzaDescription>
                </CredenzaHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CredenzaBody className="space-y-4 max-h-[60vh] overflow-y-auto">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Title</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter announcement title"
                                                {...field}
                                                disabled={isPending}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="content"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Content</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Enter announcement content"
                                                rows={6}
                                                className="resize-none"
                                                {...field}
                                                disabled={isPending}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </CredenzaBody>
                        <CredenzaFooter className="flex-col sm:flex-row gap-2 pt-4">
                            <CredenzaClose asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full sm:w-auto"
                                    disabled={isPending}
                                >
                                    Cancel
                                </Button>
                            </CredenzaClose>
                            <Button
                                type="submit"
                                className="w-full sm:w-auto"
                                disabled={isPending}
                            >
                                <LoadingSwap isLoading={isPending}>
                                    Save Changes
                                </LoadingSwap>
                            </Button>
                        </CredenzaFooter>
                    </form>
                </Form>
            </CredenzaContent>
        </Credenza>
    );
};

export default EditAnnouncementDialog;