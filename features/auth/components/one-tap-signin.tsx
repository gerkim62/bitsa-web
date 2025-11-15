"use client"

import { authClient } from "@/lib/auth-client"
import { useEffect } from "react"
import { toast } from "sonner"

interface OneTapSignInProps {
    onSuccess?: () => void
}

export default function OneTapSignIn({ onSuccess }: OneTapSignInProps) {
    const { data: session } = authClient.useSession()

    useEffect(() => {
        const initializeOneTap = async () => {
            try {
                await authClient.oneTap({
                    fetchOptions: {
                        onSuccess: () => {
                            toast.success("Successfully signed in with Google!")
                            onSuccess?.()
                        }
                    },
                    onPromptNotification: (notification) => {
                        console.warn("One Tap prompt dismissed:", notification)
                        // Optionally show alternative sign-in UI here
                    }
                })
            } catch (error) {
                console.error("One Tap initialization failed:", error)
            }
        }

        // Only initialize if user is not already signed in
        if (!session) {
            initializeOneTap()
        }
    }, [session, onSuccess])

    // This component doesn't render anything visible
    return null
}