"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { updateProfileSchema, type UpdateProfileInput } from "../schemas/update-profile";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { updateProfileAction } from "../actions/update-profile";
import { toast } from "sonner";
import { X, AlertCircle } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";
import { UploadButton } from "@uploadthing/react";
import { ourFileRouter } from "@/lib/uploadthing";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileFormProps {
    initialName: string;
    initialImage?: string | null;
    onSuccess?: () => void;
}

export default function ProfileForm({ initialName, initialImage, onSuccess }: ProfileFormProps) {
    const [serverError, setServerError] = React.useState<string | null>(null);
    const [imageUrl, setImageUrl] = React.useState<string | null>(initialImage || null);
    const [isUploading, setIsUploading] = React.useState(false);
    const router = useRouter();

    const { execute, isPending } = useAction(updateProfileAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success("Profile updated successfully!");
                reset({ name: data.payload.name, image: data.payload.image });
                router.refresh();
                onSuccess?.();
            } else {
                const errorMessage = data?.message || "Failed to update profile";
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
    } = useForm<UpdateProfileInput>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: { name: initialName, image: initialImage || "" },
    });

    // Watch form values to detect changes
    const currentName = useWatch({ control, name: "name" });
    const currentImage = useWatch({ control, name: "image" });

    // Check if there are unsaved changes
    const hasUnsavedChanges = isDirty || currentName !== initialName || currentImage !== (initialImage || "");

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

    const onSubmit = async (data: UpdateProfileInput) => {
        setServerError(null);
        execute(data);
    };

    const handleImageUpload = (res: { url: string }[]) => {
        if (res && res[0]) {
            const url = res[0].url;
            setImageUrl(url);
            setValue("image", url, { shouldDirty: true });
        }
        setIsUploading(false);
    };

    const handleRemoveImage = () => {
        setImageUrl(null);
        setValue("image", "", { shouldDirty: true });
    };

    const handleReset = () => {
        reset({ name: initialName, image: initialImage || "" });
        setImageUrl(initialImage || null);
        setServerError(null);
    };

    const isAnyPending = isPending || isUploading;

    const initials = initialName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();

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

                {/* Profile Image Section */}
                <Field>
                    <FieldLabel>Profile Image</FieldLabel>
                    <FieldContent>
                        <div className="flex items-center gap-8">
                            <div className="relative shrink-0">
                                <Avatar className="h-24 w-24 border-2 border-muted">
                                    <AvatarImage src={imageUrl || undefined} alt={initialName} />
                                    <AvatarFallback className="text-xl font-medium">{initials}</AvatarFallback>
                                </Avatar>
                                {imageUrl && (
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-destructive text-destructive-foreground shadow-lg transition-all hover:bg-destructive/90 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                        aria-label="Remove profile image"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                            <div className="flex flex-col gap-3">
                                <UploadButton<typeof ourFileRouter, "imageUploader">
                                    endpoint="imageUploader"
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
                    <FieldError errors={[errors.image]} />
                </Field>

                {/* Name Field */}
                <Field>
                    <FieldLabel>Name</FieldLabel>
                    <FieldContent>
                        <Input placeholder="Enter your name" {...register("name")} />
                    </FieldContent>
                    <FieldError errors={[errors.name]} />
                </Field>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <Button className="flex-1" type="submit" disabled={isAnyPending || !hasUnsavedChanges}>
                        <LoadingSwap isLoading={isPending}>
                            Save Changes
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