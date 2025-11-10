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
import { createLeadershipAction } from '@/features/admin/actions/leadership/create-leadership';
import { createLeadershipSchema } from '@/features/admin/schemas/leadership';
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
import { useAction } from 'next-safe-action/hooks';
import { ReactNode } from 'react';

interface CreateLeadershipDialogProps {
    children: ReactNode;
}

const CreateLeadershipDialog = ({ children }: CreateLeadershipDialogProps) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof createLeadershipSchema>>({
        resolver: zodResolver(createLeadershipSchema),
        defaultValues: {
            name: '',
            role: '',
            phone: '',
            email: '',
            imageUrl: '',
        },
    });

    const { execute, isPending } = useAction(createLeadershipAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message || 'Leadership member created successfully');
                form.reset();
                setOpen(false);
            } else {
                toast.error(data?.message || 'Failed to create leadership member');
            }
        },
        onError: (result) => {
            toast.error(result.error?.serverError || 'Failed to create leadership member');
        },
    });

    const onSubmit = (values: z.infer<typeof createLeadershipSchema>) => {
        execute(values);
    };

    return (
        <Credenza open={open} onOpenChange={setOpen}>
            <CredenzaTrigger asChild>
                {children}
            </CredenzaTrigger>
            <CredenzaContent className="max-w-2xl">
                <CredenzaHeader>
                    <CredenzaTitle className="text-xl sm:text-2xl">
                        Add Leadership Member
                    </CredenzaTitle>
                    <CredenzaDescription>
                        Add a new member to your leadership team.
                    </CredenzaDescription>
                </CredenzaHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CredenzaBody className="space-y-3 max-h-[60vh] overflow-y-auto pb-4">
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
                                                    placeholder=""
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
                                                    placeholder=""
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
                                                    placeholder=""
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
                        </CredenzaBody>
                        <CredenzaFooter className="flex-col sm:flex-row gap-2 pt-4">
                            <CredenzaClose asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full sm:w-auto h-9"
                                    disabled={isPending}
                                >
                                    Cancel
                                </Button>
                            </CredenzaClose>
                            <Button
                                type="submit"
                                className="w-full sm:w-auto h-9"
                                disabled={isPending}
                            >
                                <LoadingSwap isLoading={isPending}>
                                    Add Member
                                </LoadingSwap>
                            </Button>
                        </CredenzaFooter>
                    </form>
                </Form>
            </CredenzaContent>
        </Credenza>
    );
};

export default CreateLeadershipDialog;