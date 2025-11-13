import { Metadata } from "next"
import { Suspense } from "react"
import ResetPasswordForm from "@/features/auth/components/reset-password-form"

export const metadata: Metadata = {
    title: "Reset Your Password | BITSA",
    description: "Enter your new password to complete the reset process.",
}

export default function ResetPasswordPage() {
    return (
        <div className="container mx-auto flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center sr-only">
                    <h1 className="text-2xl font-bold">Reset Your Password</h1>
                </div>
                <Suspense fallback={<div>Loading...</div>}>
                    <ResetPasswordForm />
                </Suspense>
            </div>
        </div>
    )
}