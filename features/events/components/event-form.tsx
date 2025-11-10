"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { createEventSchema, type CreateEventInput } from "../schemas/event";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { createEventAction } from "../actions/create-event";
import { toast } from "sonner";
import { X, AlertCircle } from "lucide-react";
import { UploadButton } from "@uploadthing/react";
import { ourFileRouter } from "@/lib/uploadthing";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Image from "next/image";

interface EventFormProps {
    initialData?: {
        id: number;
        name: string;
        description?: string | null;
        date: string;
        attendeesCount?: number | null;
        isFeatured: boolean;
        bannerImage?: string | null;
    };
    onSuccess?: () => void;
}

export default function EventForm({ initialData, onSuccess }: EventFormProps) {
    const [serverError, setServerError] = React.useState<string | null>(null);
    const [bannerImageUrl, setBannerImageUrl] = React.useState<string | null>(null);
    const [isUploading, setIsUploading] = React.useState(false);

    const { execute: executeCreate, isPending } = useAction(createEventAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success("Event created successfully!");
                reset();
                setBannerImageUrl(null);
                onSuccess?.();
            } else {
                const errorMessage = data?.message || "Failed to create event";
                setServerError(errorMessage);
                toast.error(errorMessage);
            }
        },
        onError: () => {
            const errorMessage = "An unexpected error occurred";
            setServerError(errorMessage);
            toast.error(errorMessage);
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors, isDirty },
        reset,
        setValue,
        control,
    } = useForm<CreateEventInput>({
        resolver: zodResolver(createEventSchema),
        mode: 'onBlur', // Only validate on blur to avoid interrupting datetime selection
        defaultValues: initialData ? {
            name: initialData.name,
            description: initialData.description || "",
            date: new Date(initialData.date).toISOString().slice(0, 16), // Format for datetime-local
            attendeesCount: initialData.attendeesCount || undefined,
            isFeatured: initialData.isFeatured,
            bannerImage: initialData.bannerImage || "",
        } : {
            name: "",
            description: "",
            date: "",
            attendeesCount: undefined,
            isFeatured: false,
            bannerImage: "",
        },
    });

    // Watch form values to detect changes
    const currentName = useWatch({ control, name: "name" });
    const currentDescription = useWatch({ control, name: "description" });
    const currentDate = useWatch({ control, name: "date" });
    const currentAttendeesCount = useWatch({ control, name: "attendeesCount" });
    const currentIsFeatured = useWatch({ control, name: "isFeatured" });
    const currentBannerImage = useWatch({ control, name: "bannerImage" });

    // Check if there are unsaved changes
    const hasUnsavedChanges = isDirty || (
        initialData && (
            currentName !== initialData.name ||
            currentDescription !== (initialData.description || "") ||
            currentDate !== new Date(initialData.date).toISOString().slice(0, 16) ||
            currentAttendeesCount !== (initialData.attendeesCount || undefined) ||
            currentIsFeatured !== initialData.isFeatured ||
            currentBannerImage !== (initialData.bannerImage || "")
        )
    );

    // Warn user before leaving page with unsaved changes
    React.useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (hasUnsavedChanges && !isPending) {
                e.preventDefault();
                e.returnValue = "";
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [hasUnsavedChanges, isPending]);

    const onSubmit = async (data: CreateEventInput) => {
        setServerError(null);
        executeCreate(data);
    };

    const handleImageUpload = (res: { url: string }[]) => {
        if (res && res[0]) {
            const url = res[0].url;
            setBannerImageUrl(url);
            setValue("bannerImage", url, { shouldDirty: true });
        }
        setIsUploading(false);
    };

    const handleRemoveImage = () => {
        setBannerImageUrl(null);
        setValue("bannerImage", "", { shouldDirty: true });
    };

    const handleReset = () => {
        reset({
            name: "",
            description: "",
            date: "",
            attendeesCount: undefined,
            isFeatured: false,
            bannerImage: "",
        });
        setBannerImageUrl(null);
        setServerError(null);
    };

    const isAnyPending = isPending || isUploading;

    return (
        <div className="space-y-4">
            {/* Unsaved Changes Banner */}
            {hasUnsavedChanges && !isPending && (
                <div className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900 dark:border-amber-900/50 dark:bg-amber-900/10 dark:text-amber-200">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">You have unsaved changes</p>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
                {serverError && (
                    <div className="relative rounded-lg border border-destructive bg-destructive/10 p-4">
                        <button
                            type="button"
                            onClick={() => setServerError(null)}
                            className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                            aria-label="Close error message"
                        >
                            <X className="h-4 w-4" />
                        </button>
                        <FieldError className="pr-6">
                            {serverError}
                        </FieldError>
                    </div>
                )}

                {/* Name Field */}
                <Field>
                    <FieldLabel>Name</FieldLabel>
                    <FieldContent>
                        <Input placeholder="Enter event name" {...register("name")} />
                    </FieldContent>
                    <FieldError errors={[errors.name]} />
                </Field>

                {/* Description Field */}
                <Field>
                    <FieldLabel>Description</FieldLabel>
                    <FieldContent>
                        <Textarea
                            placeholder="Enter event description"
                            {...register("description")}
                            rows={4}
                        />
                    </FieldContent>
                    <FieldError errors={[errors.description]} />
                </Field>

                {/* Date Field */}
                <Field>
                    <FieldLabel>Date</FieldLabel>
                    <FieldContent>
                        <Input
                            type="datetime-local"
                            {...register("date")}
                        />
                    </FieldContent>
                    <FieldError errors={[errors.date]} />
                </Field>

                {/* Attendees Count Field */}
                <Field>
                    <FieldLabel>Attendees Count</FieldLabel>
                    <FieldContent>
                        <Input
                            type="number"
                            placeholder="Enter number of attendees"
                            {...register("attendeesCount", {
                                setValueAs: (value) => value === "" ? undefined : Number(value)
                            })}
                        />
                    </FieldContent>
                    <FieldError errors={[errors.attendeesCount]} />
                </Field>

                {/* Featured Checkbox */}
                <Field>
                    <FieldContent>
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="isFeatured"
                                checked={currentIsFeatured}
                                onCheckedChange={(checked) => setValue("isFeatured", !!checked, { shouldDirty: true })}
                            />
                            <Label htmlFor="isFeatured">Featured Event</Label>
                        </div>
                    </FieldContent>
                    <FieldError errors={[errors.isFeatured]} />
                </Field>

                {/* Banner Image Section */}
                <Field>
                    <FieldLabel>Event Banner</FieldLabel>
                    <FieldContent>
                        <div className="flex items-center gap-8">
                            <div className="relative shrink-0">
                                {bannerImageUrl ? (
                                    <div className="relative h-32 w-48 overflow-hidden rounded-lg border-2 border-muted">
                                        <Image
                                            src={bannerImageUrl}
                                            alt="Event banner"
                                            fill
                                            className="object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleRemoveImage}
                                            className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-destructive text-destructive-foreground shadow-lg transition-all hover:bg-destructive/90 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                            aria-label="Remove banner image"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex h-32 w-48 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/50">
                                        <span className="text-sm text-muted-foreground">No banner</span>
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col gap-3">
                                <UploadButton<typeof ourFileRouter, "eventBanner">
                                    endpoint="eventBanner"
                                    onClientUploadComplete={handleImageUpload}
                                    onUploadError={(error: Error) => {
                                        toast.error(`Upload failed: ${error.message}`);
                                        setIsUploading(false);
                                    }}
                                    onUploadBegin={() => {
                                        setIsUploading(true);
                                    }}
                                    appearance={{
                                        button:
                                            "ut-ready:bg-primary ut-ready:text-primary-foreground ut-ready:hover:bg-primary/90 ut-uploading:cursor-not-allowed ut-uploading:bg-primary/50 bg-primary transition-all focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 after:bg-primary px-4 py-2 text-sm font-medium rounded-md",
                                        allowedContent: "hidden",
                                        container: "w-auto",
                                    }}
                                />
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground">
                                        Image (4MB)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FieldContent>
                    <FieldError errors={[errors.bannerImage]} />
                </Field>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <Button className="flex-1" type="submit" disabled={isAnyPending || !hasUnsavedChanges}>
                        <LoadingSwap isLoading={isPending}>
                            Create Event
                        </LoadingSwap>
                    </Button>
                    {hasUnsavedChanges && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleReset}
                            disabled={isAnyPending}
                        >
                            Cancel
                        </Button>
                    )}
                </div>
            </form>
        </div>
    );
}