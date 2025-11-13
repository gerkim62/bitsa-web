import { Metadata } from "next"
import { Suspense } from "react"
import VerifyEmailForm from "@/features/auth/components/verify-email-form"

export const metadata: Metadata = {
    title: "Resend Verification Email | BITSA",
    description: "Request a new verification email if you haven't received the original one.",
}

export default function VerifyEmailPage() {
    return (
        <div className="container mx-auto flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center sr-only">
                    <h1 className="text-2xl font-bold">Verify your Email</h1>

                </div>
                <Suspense fallback={<div>Loading...</div>}>
                    <VerifyEmailForm />
                </Suspense>
            </div>
        </div>
    )
}