"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { createEventSchema, type CreateEventInput, type UpdateEventInput } from "@/features/admin/schemas/event";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { createEventAction } from "@/features/admin/actions/events/create-event";
import { updateEventAction } from "@/features/admin/actions/events/update-event";
import { toast } from "sonner";
import { X, AlertCircle, Calendar, Upload } from "lucide-react";
import { UploadButton } from "@uploadthing/react";
import { ourFileRouter } from "@/lib/uploadthing";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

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
    const [bannerImageUrl, setBannerImageUrl] = React.useState<string | null>(
        initialData?.bannerImage || null
    );
    const [isUploading, setIsUploading] = React.useState(false);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
        initialData?.date ? new Date(initialData.date) : undefined
    );
    const [bannerImageModified, setBannerImageModified] = React.useState(false);

    const { execute: executeCreate, isPending: isCreatePending } = useAction(createEventAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success("Event created successfully!");
                reset();
                setBannerImageUrl(null);
                setSelectedDate(undefined);
                setBannerImageModified(false);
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

    const { execute: executeUpdate, isPending: isUpdatePending } = useAction(updateEventAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success("Event updated successfully!");
                setBannerImageModified(false);
                onSuccess?.();
            } else {
                const errorMessage = data?.message || "Failed to update event";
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

    const isPending = isCreatePending || isUpdatePending;

    const {
        register,
        handleSubmit,
        formState: { errors, isDirty },
        reset,
        setValue,
        control,
    } = useForm<CreateEventInput>({
        resolver: zodResolver(createEventSchema),
        mode: "onBlur",
        defaultValues: initialData
            ? {
                  name: initialData.name,
                  description: initialData.description || "",
                  date: new Date(initialData.date).toISOString().slice(0, 16),
                  attendeesCount: initialData.attendeesCount || undefined,
                  isFeatured: initialData.isFeatured,
                bannerImage: null, // Don't set initial bannerImage, handle separately
              }
            : {
                  name: "",
                  description: "",
                  date: "",
                  attendeesCount: undefined,
                  isFeatured: false,
                  bannerImage: null,
              },
    });

    const currentIsFeatured = useWatch({ control, name: "isFeatured" });
    const hasUnsavedChanges = isDirty;

    React.useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (hasUnsavedChanges && !isPending) {
                e.preventDefault();
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [hasUnsavedChanges, isPending]);

    const onSubmit = async (data: CreateEventInput) => {
        setServerError(null);
        if (initialData) {
            // Update existing event - convert to UpdateEventInput format
            const updateData: UpdateEventInput = {
                id: initialData.id,
                name: data.name,
                description: data.description || undefined,
                date: new Date(data.date).toISOString(),
                attendeesCount: data.attendeesCount ? Number(data.attendeesCount) : undefined,
                isFeatured: data.isFeatured,
                bannerImage: bannerImageModified ? data.bannerImage : undefined,
            };
            executeUpdate(updateData);
        } else {
        // Create new event
            executeCreate(data);
        }
    };

    const handleImageUpload = (res: { url: string; key: string; size: number; name: string }[]) => {
        if (res && res[0]) {
            const metadata = res[0];
            setBannerImageUrl(metadata.url);
            setValue("bannerImage", metadata, { shouldDirty: true });
            setBannerImageModified(true);
        }
        setIsUploading(false);
    };

    const handleRemoveImage = () => {
        setBannerImageUrl(null);
        setValue("bannerImage", null, { shouldDirty: true });
        setBannerImageModified(true);
    };

    const handleDateSelect = (date: Date | undefined) => {
        setSelectedDate(date);
        if (date) {
            setValue("date", date.toISOString().slice(0, 16), { shouldDirty: true });
        } else {
            setValue("date", "", { shouldDirty: true });
        }
    };

    const handleReset = () => {
        reset({
            name: "",
            description: "",
            date: "",
            attendeesCount: undefined,
            isFeatured: false,
            bannerImage: null,
        });
        setBannerImageUrl(initialData?.bannerImage || null);
        setSelectedDate(initialData?.date ? new Date(initialData.date) : undefined);
        setServerError(null);
        setBannerImageModified(false);
    };

    const isAnyPending = isPending || isUploading;

    return (
        <div className="space-y-4 pb-6 md:pb-0">
            {hasUnsavedChanges && !isPending && (
                <div className="flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-900/10 dark:text-amber-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span className="font-medium">Unsaved changes</span>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {serverError && (
                    <div className="relative rounded-md border border-destructive bg-destructive/10 px-3 py-2">
                        <button
                            type="button"
                            onClick={() => setServerError(null)}
                            className="absolute right-2 top-2 rounded-sm opacity-70 hover:opacity-100"
                            aria-label="Close"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                        <p className="pr-6 text-sm text-destructive">{serverError}</p>
                    </div>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Name Field */}
                    <Field>
                        <FieldLabel>Name</FieldLabel>
                        <FieldContent>
                            <Input placeholder="Event name" {...register("name")} />
                        </FieldContent>
                        <FieldError errors={[errors.name]} />
                    </Field>

                    {/* Date Field */}
                    <Field>
                        <FieldLabel>Date & Time</FieldLabel>
                        <FieldContent>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !selectedDate && "text-muted-foreground"
                                        )}
                                        type="button"
                                    >
                                        <Calendar className="mr-2 h-4 w-4" />
                                        {selectedDate ? (
                                            format(selectedDate, "PPP 'at' p")
                                        ) : (
                                            <span>Pick a date</span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <CalendarComponent
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={handleDateSelect}
                                        autoFocus
                                    />
                                    {selectedDate && (
                                        <div className="border-t p-3">
                                            <Input
                                                type="time"
                                                value={format(selectedDate, "HH:mm")}
                                                onChange={(e) => {
                                                    const [hours, minutes] = e.target.value.split(":");
                                                    const newDate = new Date(selectedDate);
                                                    newDate.setHours(parseInt(hours), parseInt(minutes));
                                                    handleDateSelect(newDate);
                                                }}
                                                className="w-full"
                                            />
                                        </div>
                                    )}
                                </PopoverContent>
                            </Popover>
                        </FieldContent>
                        <FieldError errors={[errors.date]} />
                    </Field>

                    {/* Attendees Count Field */}
                    <Field>
                        <FieldLabel>Attendees</FieldLabel>
                        <FieldContent>
                            <Input
                                type="number"
                                placeholder="0"
                                {...register("attendeesCount", {
                                    setValueAs: (value) => (value === "" ? undefined : Number(value)),
                                })}
                            />
                        </FieldContent>
                        <FieldError errors={[errors.attendeesCount]} />
                    </Field>

                    {/* Featured Checkbox */}
                    <Field>
                        <FieldLabel>Options</FieldLabel>
                        <FieldContent>
                            <div className="flex h-10 items-center space-x-2">
                                <Checkbox
                                    id="isFeatured"
                                    checked={currentIsFeatured}
                                    onCheckedChange={(checked) =>
                                        setValue("isFeatured", !!checked, { shouldDirty: true })
                                    }
                                />
                                <Label htmlFor="isFeatured" className="cursor-pointer">
                                    Featured event
                                </Label>
                            </div>
                        </FieldContent>
                    </Field>
                </div>

                {/* Description Field */}
                <Field>
                    <FieldLabel>Description</FieldLabel>
                    <FieldContent>
                        <Textarea
                            placeholder="Event description (optional)"
                            {...register("description")}
                            rows={3}
                            className="resize-none"
                        />
                    </FieldContent>
                    <FieldError errors={[errors.description]} />
                </Field>

                {/* Banner Image Section */}
                <Field>
                    <FieldLabel>Banner Image</FieldLabel>
                    <FieldContent>
                        <div className="flex items-start gap-4">
                            {bannerImageUrl ? (
                                <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-md border">
                                    <img
                                        src={bannerImageUrl}
                                        alt="Event banner"
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90"
                                        aria-label="Remove"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex h-20 w-32 shrink-0 items-center justify-center rounded-md border border-dashed bg-muted/30">
                                    <Upload className="h-5 w-5 text-muted-foreground" />
                                </div>
                            )}
                            <div className="flex flex-col gap-2">
                                <UploadButton<typeof ourFileRouter, "eventBanner">
                                    endpoint="eventBanner"
                                    onClientUploadComplete={handleImageUpload}
                                    onUploadError={(error: Error) => {
                                        toast.error(`Upload failed: ${error.message}`);
                                        setIsUploading(false);
                                    }}
                                    onUploadBegin={() => setIsUploading(true)}
                                    appearance={{
                                        button:
                                            "ut-ready:bg-primary ut-ready:text-primary-foreground ut-ready:hover:bg-primary/90 ut-uploading:cursor-not-allowed ut-uploading:bg-primary/50 bg-primary h-9 px-3 text-sm font-medium rounded-md",
                                        allowedContent: "hidden",
                                        container: "w-auto",
                                    }}
                                />
                                <p className="text-xs text-muted-foreground">Image</p>
                            </div>
                        </div>
                    </FieldContent>
                    <FieldError errors={[errors.bannerImage]} />
                </Field>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                    <Button
                        className="flex-1"
                        type="submit"
                        disabled={isAnyPending || !hasUnsavedChanges}
                    >
                        <LoadingSwap isLoading={isPending}>{initialData ? "Update Event" : "Add Event"}</LoadingSwap>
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