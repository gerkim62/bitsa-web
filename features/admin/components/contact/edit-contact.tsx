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
import { updateContactAction } from '@/features/admin/actions/contact/update-contact';
import { updateContactSchema } from '@/features/admin/schemas/contact';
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

interface EditContactDialogProps {
    contact: {
        id: number;
        officialEmail: string;
        supportEmail: string;
        supportPhone?: string | null;
        officeHours?: string | null;
    } | null;
    children: ReactNode;
}

const EditContactDialog = ({ contact, children }: EditContactDialogProps) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof updateContactSchema>>({
        resolver: zodResolver(updateContactSchema),
        defaultValues: {
            officialEmail: contact?.officialEmail || '',
            supportEmail: contact?.supportEmail || '',
            supportPhone: contact?.supportPhone || '',
            officeHours: contact?.officeHours || '',
        },
    });

    const { execute, isPending } = useAction(updateContactAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success(data.message || 'Contact info updated successfully');
                setOpen(false);
            } else {
                toast.error(data?.message || 'Failed to update contact info');
            }
        },
        onError: (result) => {
            toast.error(result.error?.serverError || 'Failed to update contact info');
        },
    });

    const onSubmit = (values: z.infer<typeof updateContactSchema>) => {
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
                        {contact ? 'Edit Contact Information' : 'Add Contact Information'}
                    </DialogTitle>
                    <DialogDescription>
                        {contact
                            ? 'Update your organization\'s contact details.'
                            : 'Add your organization\'s contact information for the first time.'
                        }
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                        <FormField
                            control={form.control}
                            name="officialEmail"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Official Email *</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="official@organization.com"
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
                            name="supportEmail"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Support Email *</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="support@organization.com"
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
                            name="supportPhone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Support Phone</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="+1 (555) 123-4567"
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
                            name="officeHours"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Office Hours</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Mon-Fri: 9:00 AM - 5:00 PM&#10;Sat: 10:00 AM - 2:00 PM&#10;Sun: Closed"
                                            className="min-h-[100px]"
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
                                    {contact ? 'Update Contact Info' : 'Add Contact Info'}
                                </LoadingSwap>
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default EditContactDialog;