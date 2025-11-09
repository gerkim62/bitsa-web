"use client";

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { LoadingSwap } from '@/components/ui/loading-swap';
import { createAnnouncementAction } from '@/features/admin/actions/announcements/create-announcement';
import { createAnnouncementSchema } from '@/features/admin/schemas/announcement';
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
import { useAction } from 'next-safe-action/hooks';
import { ReactNode } from 'react';

interface CreateAnnouncementDialogProps {
    children: ReactNode;
}

const CreateAnnouncementDialog = ({ children }: CreateAnnouncementDialogProps) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof createAnnouncementSchema>>({
        resolver: zodResolver(createAnnouncementSchema),
        defaultValues: {
            title: '',
            content: '',
        },
    });

    const { execute, isPending } = useAction(createAnnouncementAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message || 'Announcement created successfully');
                form.reset();
                setOpen(false);
            } else {
                toast.error(data?.message || 'Failed to create announcement');
            }
        },
        onError: (result) => {
            toast.error(result.error?.serverError || 'Failed to create announcement');
        },
    });

    const onSubmit = (values: z.infer<typeof createAnnouncementSchema>) => {
        execute(values);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl sm:text-2xl">
                        New Announcement
                    </DialogTitle>
                    <DialogDescription>
                        Create a new announcement for your users.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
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
                        <DialogFooter className="flex-col sm:flex-row gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full sm:w-auto"
                                onClick={() => setOpen(false)}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="w-full sm:w-auto"
                                disabled={isPending}
                            >
                                <LoadingSwap isLoading={isPending}>
                                    Create Announcement
                                </LoadingSwap>
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default CreateAnnouncementDialog;