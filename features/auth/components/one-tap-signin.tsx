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

    const statusMessage = isLoggingIn
        ? "One Tap login…"
        : isPending
            ? "Checking session…"
            : isRefetching
                ? "Refreshing session…"
                : "Loading session…";
    useEffect(() => {
        const initializeOneTap = async () => {
            try {

                await authClient.oneTap({

                    fetchOptions: {
                        onError: (error) => {
                            console.error("One Tap sign-in error:", error)
                            toast.error("One Tap sign-in failed")
                            setIsLoggingIn(false);
                        },
                        onRequest: () => {
                            setIsLoggingIn(true);
                        },
                        onResponse: () => {
                            setIsLoggingIn(false);
                        },


                        onSuccess: () => {
                            toast.success("Signed in successfully")
                            onSuccess?.()
                            refetch()
                            setIsLoggingIn(false);
                        }
                    },
                    onPromptNotification: (notification) => {
                        console.warn("One Tap prompt dismissed:", notification)
                        setIsLoggingIn(false);
                        // Optionally show alternative sign-in UI here
                    }
                })
                setIsLoggingIn(false);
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

    if (isLoading && !isPending) {
        return (
            <div className="fixed top-4 right-4 z-1000" role="status" aria-live="polite">
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/80 text-primary-foreground rounded-lg shadow-sm border border-primary/30">
                    <div className="w-4 h-4 border-2 border-muted border-t-primary rounded-full animate-spin" aria-hidden="true" />
                    <span className="text-sm font-medium">{statusMessage}</span>
                </div>
            </div>
        )
    }

    // This component doesn't render anything visible
    return null
}