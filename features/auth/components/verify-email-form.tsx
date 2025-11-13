"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { Mail, RefreshCw, X } from "lucide-react"

const verifyEmailSchema = z.object({
    email: z.email("Please enter a valid email address"),
})

type VerifyEmailData = z.infer<typeof verifyEmailSchema>

export default function VerifyEmailForm() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [emailSent, setEmailSent] = React.useState(false)
    const [serverError, setServerError] = React.useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<VerifyEmailData>({ resolver: zodResolver(verifyEmailSchema) })

  const watchedEmail = watch("email")

  const onSubmit = async (data: VerifyEmailData) => {
      setServerError(null)
        setIsLoading(true)
        try {
            const result = await authClient.sendVerificationEmail({
                email: data.email,
                callbackURL: window.location.origin,
            })

            if (result.error) {
                setServerError(result.error.message || "Failed to send verification email. Please try again.")
            } else {
                setEmailSent(true)
                toast.success("Verification email sent! Please check your inbox.")
            }
        } catch {
            setServerError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    const handleResend = async () => {
        if (!watchedEmail) {
            setServerError("Please enter your email address first")
            return
        }

        setServerError(null)
        setIsLoading(true)
        try {
            const result = await authClient.sendVerificationEmail({
                email: watchedEmail,
                callbackURL: window.location.origin,
            })

            if (result.error) {
                setServerError("Failed to resend verification email. Please try again.")
            } else {
                setEmailSent(true)
                toast.success("Verification email resent! Please check your inbox.")
            }
        } catch {
            setServerError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    if (emailSent) {
        return (
            <div className="space-y-6 text-center">
                <div className="space-y-2">
                    <Mail className="mx-auto h-12 w-12 text-green-500" />
                    <h2 className="text-xl font-semibold">Check Your Email</h2>
                    <p className="text-muted-foreground">
                        We sent a verification email to your account. Please check your inbox and click the verification link to complete your registration.
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Didn&apos;t receive the email? Check your spam folder or click resend below.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    onClick={handleResend}
                    disabled={isLoading}
                    className="w-full"
                >
                    <LoadingSwap isLoading={isLoading}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Resend Verification Email
                    </LoadingSwap>
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-4">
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
                    <p className="pr-6 text-sm text-destructive">
                        {serverError}
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Field>
                <FieldLabel>Email Address</FieldLabel>
                <FieldContent>
                    <Input
                        type="email"
                        placeholder="Enter your email address"
                        {...register("email")}
                    />
                </FieldContent>
                <FieldError errors={[errors.email]} />
            </Field>

            <Button type="submit" className="w-full" disabled={isLoading}>
                <LoadingSwap isLoading={isLoading}>
                    <Mail className="mr-2 h-4 w-4" />
                    Send Verification Email
                </LoadingSwap>
            </Button>
        </form>
        </div>
    )
}