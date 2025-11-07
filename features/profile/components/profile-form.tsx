"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAction } from "next-safe-action/hooks";
import { updateNameSchema, type UpdateNameInput } from "../schemas/update-name";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { updateNameAction } from "../actions/update-name";
import { toast } from "sonner";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProfileFormProps {
    initialName: string;
    onSuccess?: () => void;
}

export default function ProfileForm({ initialName, onSuccess }: ProfileFormProps) {
    const [serverError, setServerError] = React.useState<string | null>(null);
    const router = useRouter()

    const { execute, isExecuting } = useAction(updateNameAction, {
        onSuccess: ({ data }) => {
            if (data?.success) {
                toast.success("Name updated successfully!");
             
                reset({ name: data.payload.name });
                router.refresh()
                onSuccess?.();
            } else {
                const errorMessage = data?.message || "Failed to update name";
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
    } = useForm<UpdateNameInput>({
        resolver: zodResolver(updateNameSchema),
        defaultValues: { name: initialName },
    });

    const onSubmit = async (data: UpdateNameInput) => {
        setServerError(null);
        execute(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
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

            <Field>
                <FieldLabel>Name</FieldLabel>
                <FieldContent>
                    <Input placeholder="Enter your name" {...register("name")} />
                </FieldContent>
                <FieldError errors={[errors.name]} />
            </Field>

            <Button className="w-full" type="submit" disabled={isExecuting}>
                <LoadingSwap isLoading={isExecuting}>
                    Update Name
                </LoadingSwap>
            </Button>
        </form>
    );
}