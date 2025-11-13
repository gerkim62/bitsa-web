"use client"

import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { authClient } from "@/lib/auth-client"
import { AlertCircle, Mail, RefreshCw, X } from "lucide-react"
import { useQueryState } from "nuqs"
import * as React from "react"
import { toast } from "sonner"
import AuthDialog from "./auth-dialog"
import Link from "next/link"

export default function VerifyEmailForm() {
    const [email] = useQueryState("email")
    const [isLoading, setIsLoading] = React.useState(false)
    const [serverError, setServerError] = React.useState<string | null>(null)
    const [countdown, setCountdown] = React.useState(0)

    React.useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
            return () => clearTimeout(timer)
        }
    }, [countdown])

    const handleResend = async () => {
        if (!email) {
            setServerError("Email address not found. Please try signing up again.")
            return
        }

        setServerError(null)
        setIsLoading(true)
        try {
            const result = await authClient.sendVerificationEmail({
                email,
                callbackURL: window.location.origin,
            })

            if (result.error) {
                setServerError(result.error.message || "Failed to send verification email. Please try again.")
            } else {
                setCountdown(60)
                toast.success("Verification email sent! Please check your inbox.")
            }
        } catch {
            setServerError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    if (!email) {
        return (
            <div className="space-y-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <AlertCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight">No Email Address Found</h2>
                    <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                        We couldn&apos;t find your email address. Please try to log in again.
                    </p>
                </div>
                <AuthDialog>
                    <Button variant="default" className="mt-4" >
                        Login or Signup
                    </Button>
                </AuthDialog>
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
                        <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-destructive font-medium">
                            {serverError}
                        </p>
                    </div>
                </div>
            )}

            <div className="space-y-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 ring-8 ring-primary/5">
                    <Mail className="h-8 w-8 text-primary" />
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2">
                        <h2 className="text-2xl font-semibold tracking-tight">Verify Your Email</h2>

                    </div>
                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">
                            We&apos;ve sent a verification link to
                        </p>
                        <p className="font-semibold text-foreground text-base">{email}</p>
                    </div>
                </div>

                <div className="rounded-lg border bg-muted/50 p-4 text-sm text-muted-foreground">
                    <p>Click the link in the email to verify your account. Don&apos;t forget to check your spam folder!</p>
                </div>
            </div>

            <div className="space-y-4 pt-2">
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleResend}
                    disabled={isLoading || countdown > 0}
                    className="w-full flex h-11 font-medium items-center justify-center"
                >
                    <LoadingSwap className="flex items-center justify-center" isLoading={isLoading}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        {countdown > 0 ? `Resend in ${countdown}s` : "Resend Verification Email"}
                    </LoadingSwap>
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                    Need help?{" "}
                    <Link href="/contact-us" className="font-medium underline underline-offset-4 hover:text-foreground transition-colors">
                        Contact support
                    </Link>
                </p>
            </div>
        </div>
    )
}