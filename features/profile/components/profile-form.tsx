"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { updateProfileSchema, type UpdateProfileInput } from "../schemas/update-profile";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { updateProfileAction } from "../actions/update-profile";
import { toast } from "sonner";
import { X, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { UploadButton } from "@uploadthing/react";
import { ourFileRouter } from "@/lib/uploadthing";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileFormProps {
    initialName: string;
    initialImage?: string | null;
    onSuccess?: () => void;
}

interface ProfileFormProps {
    initialName: string;
    onSuccess?: () => void;
}

export default function ProfileForm({ initialName, initialImage, onSuccess }: ProfileFormProps) {
    const [serverError, setServerError] = React.useState<string | null>(null);
    const [imageUrl, setImageUrl] = React.useState<string | null>(initialImage || null);
    const router = useRouter()

    const { execute, isExecuting } = useAction(updateProfileAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success("Profile updated successfully!");

                reset({ name: data.payload.name, image: data.payload.image });
                router.refresh()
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
        formState: { errors },
        reset,
        setValue,
    } = useForm<UpdateProfileInput>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: { name: initialName, image: initialImage || "" },
    });

    const onSubmit = async (data: UpdateProfileInput) => {
        setServerError(null);
        execute(data);
    };

    const handleImageUpload = (res: { url: string }[]) => {
        if (res && res[0]) {
            const url = res[0].url;
            setImageUrl(url);
            setValue("image", url);
            toast.success("Image uploaded successfully!");
        }
    };

    const handleRemoveImage = () => {
        setImageUrl(null);
        setValue("image", "");
    };

    const initials = initialName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    return (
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
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={imageUrl || undefined} alt={initialName} />
                            <AvatarFallback>{initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex gap-2">
                            <UploadButton<typeof ourFileRouter, "imageUploader">
                                endpoint="imageUploader"
                                onClientUploadComplete={handleImageUpload}
                                onUploadError={(error: Error) => {
                                    toast.error(`Upload failed: ${error.message}`);
                                }}
                                className="ut-button:bg-primary ut-button:text-primary-foreground ut-button:hover:bg-primary/90 ut-button:ut-uploading:bg-primary/80"
                            />
                            {imageUrl && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={handleRemoveImage}
                                    className="text-destructive hover:text-destructive"
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Remove
                                </Button>
                            )}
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

            <Button className="w-full" type="submit" disabled={isExecuting}>
                <LoadingSwap isLoading={isExecuting}>
                    Update Profile
                </LoadingSwap>
            </Button>
        </form>
    );
}