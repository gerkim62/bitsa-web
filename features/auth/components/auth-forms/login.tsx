"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, type LoginData } from "@/features/auth/schemas/login"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { AuthFormProps } from "./types"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { X } from "lucide-react"

export default function LoginForm(
    { onFinish }: AuthFormProps
) {
    const [serverError, setServerError] = React.useState<string | null>(null)
    const [needsVerification, setNeedsVerification] = React.useState(false)
    const [resendLoading, setResendLoading] = React.useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        getValues,
    } = useForm<LoginData>({ resolver: zodResolver(LoginSchema) })

    const onSubmit = async (data: LoginData) => {
        setServerError(null)
        
        try {
            const result = await authClient.signIn.email({
                email: data.email,
                password: data.password,
            })

            if (result.error) {
                const errorMessage = result.error.message || "Login failed"

                // Handle email verification required error
                if (result.error.status === 403 && errorMessage.toLowerCase().includes('verify')) {
                    setServerError("Please verify your email address before signing in. Check your email for a verification link.")
                    setNeedsVerification(true)
                } else {
                    setServerError(errorMessage)
                    setNeedsVerification(false)
                }

                toast.error(errorMessage)
                return
            }

            setNeedsVerification(false)

            toast.success("Successfully signed in!")
            onFinish?.()
        } catch {
            const errorMessage = "An unexpected error occurred"
            setServerError(errorMessage)
            toast.error(errorMessage)
        }
    }

    const handleResendVerification = async () => {
        const email = getValues("email")
        if (!email) {
            toast.error("Please enter your email address first")
            return
        }

        setResendLoading(true)
        try {
            const result = await authClient.sendVerificationEmail({
                email,
                callbackURL: window.location.origin,
            })

            if (result.error) {
                toast.error("Failed to resend verification email")
            } else {
                toast.success("Verification email sent! Please check your inbox.")
            }
        } catch {
            toast.error("Failed to resend verification email")
        } finally {
            setResendLoading(false)
        }
    }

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
                    {needsVerification && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleResendVerification}
                            disabled={resendLoading}
                            className="mt-2"
                        >
                            <LoadingSwap isLoading={resendLoading}>
                                Resend verification email
                            </LoadingSwap>
                        </Button>
                    )}
                </div>
            )}

            <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldContent>
                    <Input placeholder="" {...register("email")} />
                </FieldContent>
                <FieldError errors={[errors.email]} />
            </Field>

            <Field>
                <FieldLabel>Password</FieldLabel>
                <FieldContent>
                    <PasswordInput {...register("password")} />
                </FieldContent>
                <FieldError errors={[errors.password]} />
            </Field>

            <Button className="w-full" type="submit" disabled={isSubmitting}>
                <LoadingSwap isLoading={isSubmitting}>
                    Sign in
                </LoadingSwap>
            </Button>
        </form>
    )
}
