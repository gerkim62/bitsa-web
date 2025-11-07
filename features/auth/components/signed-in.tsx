"use client"

import { authClient } from "@/lib/auth-client"
import { ReactNode } from "react"

interface SignedInProps {
    children: ReactNode
}

export function SignedIn({ children }: SignedInProps) {
    const { data: session } = authClient.useSession()

    if (!session) {
        return null
    }

    return <>{children}</>
}