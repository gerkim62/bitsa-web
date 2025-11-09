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
import { useAction } from 'next-safe-action/hooks';
import { editLeadershipAction } from '@/features/admin/actions/leadership/edit-leadership';
import { editLeadershipSchema } from '@/features/admin/schemas/leadership';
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
import { ReactNode } from 'react';

interface EditLeadershipDialogProps {
    leadership: {
        id: number;
        name: string;
        role: string;
        phone?: string | null;
        email?: string | null;
        imageUrl?: string | null;
        displayOrder: number;
    };
    children: ReactNode;
}

const EditLeadershipDialog = ({ leadership, children }: EditLeadershipDialogProps) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof editLeadershipSchema>>({
        resolver: zodResolver(editLeadershipSchema),
        defaultValues: {
            id: leadership.id,
            name: leadership.name,
            role: leadership.role,
            phone: leadership.phone || '',
            email: leadership.email || '',
            imageUrl: leadership.imageUrl || '',
        },
    });

    const { execute, isPending } = useAction(editLeadershipAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message || 'Leadership member updated successfully');
                setOpen(false);
            } else {
                toast.error(data?.message || 'Failed to update leadership member');
            }
        },
        onError: (result) => {
            toast.error(result.error?.serverError || 'Failed to update leadership member');
        },
    });

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);
        if (newOpen) {
            form.reset({
                id: leadership.id,
                name: leadership.name,
                role: leadership.role,
                phone: leadership.phone || '',
                email: leadership.email || '',
                imageUrl: leadership.imageUrl || '',
            });
        }
    };

    const onSubmit = (values: z.infer<typeof editLeadershipSchema>) => {
        execute(values);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl sm:text-2xl">
                        Edit Leadership Member
                    </DialogTitle>
                    <DialogDescription>
                        Make changes to the leadership member information.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 py-3">
                        {/* 2-column grid for name and role */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm">Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter full name"
                                                className="h-9"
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
                                name="role"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm">Role</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g., President"
                                                className="h-9"
                                                {...field}
                                                disabled={isPending}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* 2-column grid for email and phone */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm">Email (Optional)</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="email@example.com"
                                                className="h-9"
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
                                name="phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm">Phone (Optional)</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="+1234567890"
                                                className="h-9"
                                                {...field}
                                                disabled={isPending}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* 2-column grid for image URL and display order */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="imageUrl"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm">Image URL (Optional)</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="url"
                                                placeholder="https://example.com/image.jpg"
                                                className="h-9"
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
                                name="displayOrder"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm">Display Order</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min="0"
                                                placeholder="0"
                                                className="h-9"
                                                {...field}
                                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                                disabled={isPending}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <DialogFooter className="flex-col sm:flex-row gap-2 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full sm:w-auto h-9"
                                onClick={() => setOpen(false)}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="w-full sm:w-auto h-9"
                                disabled={isPending}
                            >
                                <LoadingSwap isLoading={isPending}>
                                    Save Changes
                                </LoadingSwap>
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default EditLeadershipDialog;