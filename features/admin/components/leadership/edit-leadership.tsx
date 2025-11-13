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
import { UploadButton } from "@uploadthing/react";
import { ourFileRouter } from "@/lib/uploadthing";
import { Label } from "@/components/ui/label";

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
    const [image, setImage] = useState<{ url: string; key: string; size: number; name: string } | null>(
        leadership.imageUrl ? { url: leadership.imageUrl, key: '', size: 0, name: '' } : null
    );

    const form = useForm<z.infer<typeof editLeadershipSchema>>({
        resolver: zodResolver(editLeadershipSchema),
        defaultValues: {
            id: leadership.id,
            name: leadership.name,
            role: leadership.role,
            phone: leadership.phone || '',
            email: leadership.email || '',
            image: leadership.imageUrl ? { url: leadership.imageUrl, key: '', size: 0, name: '' } : null,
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
            const initialImage = leadership.imageUrl ? { url: leadership.imageUrl, key: '', size: 0, name: '' } : null;
            setImage(initialImage);
            form.reset({
                id: leadership.id,
                name: leadership.name,
                role: leadership.role,
                phone: leadership.phone || '',
                email: leadership.email || '',
                image: initialImage,
            });
        }
    };

    const onSubmit = (values: z.infer<typeof editLeadershipSchema>) => {
        execute(values);
    };

    const handleImageUpload = (res: { url: string; key: string; size: number; name: string }[]) => {
        if (res && res[0]) {
            const metadata = res[0];
            setImage(metadata);
            form.setValue("image", metadata, { shouldDirty: true });
        }
    };

    const handleRemoveImage = () => {
        setImage(null);
        form.setValue("image", null, { shouldDirty: true });
    };

    return (
        <Credenza open={open} onOpenChange={handleOpenChange}>
            <CredenzaTrigger asChild>
                {children}
            </CredenzaTrigger>
            <CredenzaContent className="max-w-2xl">
                <CredenzaHeader>
                    <CredenzaTitle className="text-xl sm:text-2xl">
                        Edit Leadership Member
                    </CredenzaTitle>
                    <CredenzaDescription>
                        Make changes to the leadership member information.
                    </CredenzaDescription>
                </CredenzaHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CredenzaBody className="space-y-3 max-h-[60vh] overflow-y-auto">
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

                            {/* 2-column grid for image upload and display order */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label className="text-sm">Image (Optional)</Label>
                                    <div className="flex items-center gap-3">
                                        {image ? (
                                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border">
                                                <img
                                                    src={image.url}
                                                    alt="Leadership image"
                                                    className="w-full h-full object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveImage}
                                                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90"
                                                    aria-label="Remove"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-dashed bg-muted/30">
                                                <span className="text-xs text-muted-foreground">No image</span>
                                            </div>
                                        )}
                                        <div className="flex flex-col gap-2">
                                            <UploadButton<typeof ourFileRouter, "leadershipImage">
                                                endpoint="leadershipImage"
                                                onClientUploadComplete={handleImageUpload}
                                                onUploadError={(error: Error) => {
                                                    toast.error(`Upload failed: ${error.message}`);
                                                }}
                                                appearance={{
                                                    button:
                                                        "ut-ready:bg-primary ut-ready:text-primary-foreground ut-ready:hover:bg-primary/90 ut-uploading:cursor-not-allowed ut-uploading:bg-primary/50 bg-primary h-8 px-3 text-sm font-medium rounded-md",
                                                    allowedContent: "hidden",
                                                    container: "w-auto",
                                                }}
                                            />
                                            <p className="text-xs text-muted-foreground">Upload image</p>
                                        </div>
                                    </div>
                                </div>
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

export default EditLeadershipDialog;