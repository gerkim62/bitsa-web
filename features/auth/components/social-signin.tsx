"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { siGithub, siGoogle } from "simple-icons"

interface SocialSignInProps {
  onSuccess?: () => void
}

export default function SocialSignIn({ onSuccess }: SocialSignInProps) {
  const [isLoading, setIsLoading] = React.useState<string | null>(null)

  const handleSocialSignIn = async (provider: "github" | "google") => {
    setIsLoading(provider)

    try {
      const result = await authClient.signIn.social({
        provider,
      })

      if (result.error) {
        toast.error(result.error.message || `Failed to sign in with ${provider}`)
        return
      }

      toast.success(`Successfully signed in with ${provider}!`)
      onSuccess?.()
    } catch {
      toast.error(`An unexpected error occurred while signing in with ${provider}`)
    } finally {
      setIsLoading(null)
    }
  }

  return (
    <div className="grid gap-2">
      <Button
        variant="outline"
        className="w-full"
        onClick={() => handleSocialSignIn("github")}
        disabled={isLoading !== null}
      >
        <LoadingSwap isLoading={isLoading === "github"}>
          <svg
            className="mr-2 h-4 w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d={siGithub.path} />
          </svg>
          Continue with GitHub
        </LoadingSwap>
      </Button>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => handleSocialSignIn("google")}
        disabled={isLoading !== null}
      >
        <LoadingSwap isLoading={isLoading === "google"}>
          <svg
            className="mr-2 h-4 w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d={siGoogle.path} />
          </svg>
          Continue with Google
        </LoadingSwap>
      </Button>
    </div>
  )
}