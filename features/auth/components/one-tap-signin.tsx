"use client"

import { authClient } from "@/lib/auth-client"
import { useEffect, useState } from "react"
import { toast } from "sonner"

interface OneTapSignInProps {
    onSuccess?: () => void
}

export default function OneTapSignIn({ onSuccess }: OneTapSignInProps) {
    const { data: session, refetch, isPending, isRefetching } = authClient.useSession()

    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const isLoading = isLoggingIn || isPending || isRefetching;

    useEffect(() => {
        const initializeOneTap = async () => {
            try {
                setIsLoggingIn(true);
                await authClient.oneTap({
                    fetchOptions: {
                        onSuccess: () => {
                            toast.success("Successfully signed in with Google!")
                            onSuccess?.()
                            refetch()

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
            finally {
                setIsLoggingIn(false);
            }
        }

        // Only initialize if user is not already signed in and not currently loading
        if (!session && !isLoading) {
            initializeOneTap()
        }
    }, [session, onSuccess, refetch, isLoading])

    if (isLoading) {
        return    <div className="fixed top-4 left-4 z-2000">
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-500 dark:bg-blue-700 rounded-lg shadow-sm border border-border">
                    <div className="w-4 h-4 border-2 border-muted border-t-primary rounded-full animate-spin" />
                 
                </div>
            </div>
    }

    // This component doesn't render anything visible
    return null
}