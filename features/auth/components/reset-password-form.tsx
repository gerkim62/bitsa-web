"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { PasswordInput } from "@/components/ui/password-input"
import { ResetPasswordSchema, type ResetPasswordData } from "@/features/auth/schemas/reset-password"
import { authClient } from "@/lib/auth-client"
import { zodResolver } from "@hookform/resolvers/zod"
import { AlertCircle, CheckCircle, X } from "lucide-react"
import * as React from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import AuthDialog from "./auth-dialog"
import { useQueryState } from "nuqs"
import { useRouter } from "nextjs-toploader/app"

export default function ResetPasswordForm() {
    const [token, setToken] = useQueryState("token", { history: 'replace' });
    const [serverError, setServerError] = React.useState<string | null>(null)
    const [isSuccess, setIsSuccess] = React.useState(false)
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordData>({ resolver: zodResolver(ResetPasswordSchema) })

    const onSubmit = async (data: ResetPasswordData) => {
        if (!token) {
            setServerError("Invalid reset link. Please request a new password reset.")
            return
        }

        setServerError(null)

        try {
            const result = await authClient.resetPassword({
                newPassword: data.password,
                token,
            })

            if (result.error) {
                const errorMessage = result.error.message || "Failed to reset password"
                setServerError(errorMessage)
                toast.error(errorMessage)

                // INVALID_TOKEN
                if (result.error.code === "INVALID_TOKEN") {
                    setToken(null);
                }

                return
            }

            setIsSuccess(true)
            toast.success("Password reset successfully! You can now sign in with your new password.")
        } catch {
            const errorMessage = "An unexpected error occurred. Please try again."
            setServerError(errorMessage)
            toast.error(errorMessage)
        }
    }

    // If no token, show error state
    if (!token) {
        return (
            <div className="space-y-6">
                <div className="text-center space-y-6">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 ring-8 ring-destructive/5">
                        <AlertCircle className="h-8 w-8 text-destructive" />
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-2xl font-semibold tracking-tight">Invalid Reset Link</h2>
                        <p className="text-sm text-muted-foreground">
                            This password reset link is invalid or has expired. Please request a new one.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <AuthDialog>

                        <Button className="w-full">

                            Retry Password Reset

                        </Button>
                    </AuthDialog>


                </div>
            </div>
        )
    }

    // If success, show success state
    if (isSuccess) {
        return (
            <div className="space-y-6">
                <div className="text-center space-y-6">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 ring-8 ring-green-500/5">
                        <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-2xl font-semibold tracking-tight">Password Reset Successful</h2>
                        <p className="text-sm text-muted-foreground">
                            Your password has been successfully reset. You can now sign in with your new password.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <AuthDialog onSuccess={
                        () => router.replace("/")
                    }>
                        <Button className="w-full">
                            Sign In
                        </Button>
                    </AuthDialog>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {serverError && (
                <div className="relative rounded-lg border border-destructive/50 bg-destructive/10 p-4 animate-in fade-in-50 slide-in-from-top-2">
                    <button
                        type="button"
                        onClick={() => setServerError(null)}
                        className="absolute right-3 top-3 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        aria-label="Dismiss error"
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

            <div className="space-y-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 ring-8 ring-primary/5">
                    <CheckCircle className="h-8 w-8 text-primary" />
                </div>

                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight">Reset Your Password</h2>
                    <p className="text-sm text-muted-foreground">
                        Enter your new password below to complete the reset process.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Field>
                    <FieldLabel>New Password</FieldLabel>
                    <FieldContent>
                        <PasswordInput {...register("password")} />
                    </FieldContent>
                    <FieldError errors={[errors.password]} />
                </Field>

                <Field>
                    <FieldLabel>Confirm New Password</FieldLabel>
                    <FieldContent>
                        <PasswordInput {...register("confirmPassword")} />
                    </FieldContent>
                    <FieldError errors={[errors.confirmPassword]} />
                </Field>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    <LoadingSwap isLoading={isSubmitting}>
                        Reset Password
                    </LoadingSwap>
                </Button>
            </form>

            <div className="text-center">
                <div className="text-xs text-muted-foreground">
                    Remember your password?{" "}
                    <AuthDialog>
                        <span className="font-medium underline underline-offset-4 hover:text-foreground transition-colors cursor-pointer">
                            Sign in
                        </span>
                    </AuthDialog>
                </div>
            </div>
        </div>
    )
}