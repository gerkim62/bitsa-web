"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Credenza,
  CredenzaContent,
  CredenzaDescription,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
  CredenzaBody,
} from "@/components/credenza";
import { PasswordInput } from "@/components/ui/password-input";
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { LoadingSwap } from "@/components/ui/loading-swap";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { X, AlertCircle, CheckCircle } from "lucide-react";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters long")
      .max(100, "New password must be less than 100 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

type ChangePasswordData = z.infer<typeof changePasswordSchema>;

interface ChangePasswordDialogProps {
  children: React.ReactNode;
}

export default function ChangePasswordDialog({ children }: ChangePasswordDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ChangePasswordData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordData) => {
    setServerError(null);

    try {
      const result = await authClient.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });

      if (result.error) {
        const errorMessage = result.error.message || "Failed to change password";
        setServerError(errorMessage);
        toast.error(errorMessage);
        return;
      }

      setIsSuccess(true);
      toast.success("Password changed successfully!");
      reset();
    } catch {
      const errorMessage = "An unexpected error occurred";
      setServerError(errorMessage);
      toast.error(errorMessage);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      // Reset form when dialog closes
      reset();
      setServerError(null);
      setIsSuccess(false);
    }
  };

  if (isSuccess) {
    return (
      <Credenza open={open} onOpenChange={handleOpenChange}>
        <CredenzaTrigger asChild>
          {children}
        </CredenzaTrigger>
        <CredenzaContent>
          <CredenzaHeader>
            <CredenzaTitle>Password Changed</CredenzaTitle>
            <CredenzaDescription>
              Your password has been successfully updated.
            </CredenzaDescription>
          </CredenzaHeader>
          <CredenzaBody className="pb-4 md:pb-0">
            <div className="text-center space-y-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 ring-8 ring-green-500/5">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Password Updated</h3>
                <p className="text-sm text-muted-foreground">
                  Your password has been changed successfully. You can now use your new password to sign in.
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => setOpen(false)}>
                Done
              </Button>
            </div>
          </CredenzaBody>
        </CredenzaContent>
      </Credenza>
    );
  }

  return (
    <Credenza open={open} onOpenChange={handleOpenChange}>
      <CredenzaTrigger asChild>
        {children}
      </CredenzaTrigger>
      <CredenzaContent>
        <CredenzaHeader>
          <CredenzaTitle>Change Password</CredenzaTitle>
          <CredenzaDescription>
            Update your password to keep your account secure.
          </CredenzaDescription>
        </CredenzaHeader>
        <CredenzaBody className="pb-4 md:pb-0">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                <div className="flex gap-3 pr-8">
                  <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive font-medium">
                    {serverError}
                  </p>
                </div>
              </div>
            )}

            <Field>
              <FieldLabel>Current Password</FieldLabel>
              <FieldContent>
                <PasswordInput
                  placeholder="Enter your current password"
                  {...register("currentPassword")}
                />
              </FieldContent>
              <FieldError errors={[errors.currentPassword]} />
            </Field>

            <Field>
              <FieldLabel>New Password</FieldLabel>
              <FieldContent>
                <PasswordInput
                  placeholder="Enter your new password"
                  {...register("newPassword")}
                />
              </FieldContent>
              <FieldError errors={[errors.newPassword]} />
            </Field>

            <Field>
              <FieldLabel>Confirm New Password</FieldLabel>
              <FieldContent>
                <PasswordInput
                  placeholder="Confirm your new password"
                  {...register("confirmPassword")}
                />
              </FieldContent>
              <FieldError errors={[errors.confirmPassword]} />
            </Field>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                <LoadingSwap isLoading={isSubmitting}>
                  Change Password
                </LoadingSwap>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
}