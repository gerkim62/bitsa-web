"use client"

import { authClient } from "@/lib/auth-client"
import { ReactNode } from "react"

interface SignedOutProps {
    children: ReactNode
}

export function SignedOut({ children }: SignedOutProps) {
    const { data: session } = authClient.useSession()

    if (session) {
        return null
    }

    return <>{children}</>
}