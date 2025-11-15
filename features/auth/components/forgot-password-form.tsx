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
import { Mail, ArrowLeft, RefreshCw } from "lucide-react"

const forgotPasswordSchema = z.object({
  email: z.email("Please enter a valid email address"),
})

type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>

interface ForgotPasswordFormProps {
  onBack: () => void
}

export default function ForgotPasswordForm({ onBack }: ForgotPasswordFormProps) {
  const [isLoading, setIsLoading] = React.useState(false)
  const [emailSent, setEmailSent] = React.useState(false)
  const [countdown, setCountdown] = React.useState(0)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ForgotPasswordData>({ resolver: zodResolver(forgotPasswordSchema) })

  const watchedEmail = watch("email")

  React.useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const onSubmit = async (data: ForgotPasswordData) => {
    setIsLoading(true)
    try {
      const result = await authClient.forgetPassword({
        email: data.email,
        redirectTo: "/reset-password",
      })

      if (result.error) {
        toast.error(result.error.message || "Failed to send reset email.")
      } else {
        setEmailSent(true)
        setCountdown(60)
        toast.success("Password reset email sent! Please check your inbox.")
      }
    } catch {
      toast.error("An unexpected error occurred.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    if (!watchedEmail || countdown > 0) return

    setIsLoading(true)
    try {
      const result = await authClient.forgetPassword({
        email: watchedEmail,
        redirectTo: "/reset-password",
      })

      if (result.error) {
        toast.error(result.error.message || "Failed to resend reset email.")
      } else {
        setCountdown(60)
        toast.success("Password reset email resent! Please check your inbox.")
      }
    } catch {
      toast.error("An unexpected error occurred.")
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
            We sent a password recovery link to your email address. Please check your inbox and click the link to regain access to your account.
          </p>
          <p className="text-sm text-muted-foreground">
            Didn&apos;t receive the email? Check your spam folder. You can request a new reset link {countdown > 0 ? `in ${countdown} seconds` : 'now'}.
          </p>
        </div>

        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleResend}
            disabled={isLoading || countdown > 0}
            className="w-full"
          >
            <LoadingSwap className="flex items-center justify-center"  isLoading={isLoading}>
              {countdown > 0 ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Resend in {countdown}s
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Resend Recovery Email
                </>
              )}
            </LoadingSwap>
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={onBack}
            className="w-full"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Sign In
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold sr-only">Forgot Your Password?</h2>
        <p className="text-muted-foreground text-sm">
         Enter your email address and we&apos;ll send you a link to get back into your account.
        </p>
      </div>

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
          <LoadingSwap className="flex items-center justify-center" isLoading={isLoading}>
            <Mail className="mr-2 h-4 w-4" />
            Send Recovery Email
          </LoadingSwap>
        </Button>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={onBack}
          className="text-primary hover:underline font-medium text-sm"
        >
          <ArrowLeft className="inline mr-1 h-3 w-3" />
          Back to Sign In
        </button>
      </div>
    </div>
  )
}