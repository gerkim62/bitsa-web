import { Metadata } from "next"
import VerifyEmailForm from "@/features/auth/components/verify-email-form"

export const metadata: Metadata = {
    title: "Verify Email | BITSA",
    description: "Verify your email address to complete your account setup.",
}

export default function VerifyEmailPage() {
    return (
        <div className="container mx-auto flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Verify Your Email</h1>
                    <p className="text-muted-foreground">
                        Enter your email address to receive a verification link.
                    </p>
                </div>
                <VerifyEmailForm />
            </div>
        </div>
    )
}