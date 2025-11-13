import { Metadata } from "next"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Email Verified | BITSA",
    description: "Your email has been successfully verified.",
}

export default function EmailVerifiedPage() {
    return (
        <div className="container mx-auto flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-md space-y-6 text-center">
                <div className="flex justify-center">
                    <CheckCircle className="h-16 w-16 text-green-500" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold">Email Verified!</h1>
                    <p className="text-muted-foreground">
                        Your email address has been successfully verified. You can now access all features of your account.
                    </p>
                </div>

                <div className="space-y-3">
                    <Button asChild className="w-full">
                        <Link href="/my/profile">
                            Go to Profile
                        </Link>
                    </Button>

                    <Button variant="outline" asChild className="w-full">
                        <Link href="/">
                            Go to Homepage
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}