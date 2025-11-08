"use client"

import { useState } from "react"
import { useQueryState, parseAsStringLiteral } from "nuqs"
import { Suspense } from "react"
import {
    Credenza,
    CredenzaContent,
    CredenzaDescription,
    CredenzaHeader,
    CredenzaTitle,
    CredenzaTrigger,
} from "@/components/credenza"
import AuthForms from "./auth-forms"
import { useRouter } from "nextjs-toploader/app"

interface AuthDialogProps {
    children: React.ReactNode
}

interface AuthDialogContentProps {
    setOpen: (value: boolean) => void
}

function AuthDialogContent({ setOpen }: AuthDialogContentProps) {
    const [authType] = useQueryState("auth", parseAsStringLiteral(["login", "register"]).withDefault("login"))

    const router = useRouter();

    return (
        <>
            <CredenzaHeader>
                <CredenzaTitle className="text-center text-2xl font-bold">
                    {authType === "login" ? "Welcome Back" : "Create Account"}
                </CredenzaTitle>
                <CredenzaDescription className="text-center">
                    {authType === "login" ? "Sign in to your account" : "Join us today"}
                </CredenzaDescription>
            </CredenzaHeader>
            <AuthForms
                onFinish={() => {
                    setOpen(false);
                    router.refresh();
                }}
            />
        </>
    )
}

export default function AuthDialog({ children }: AuthDialogProps) {
    const [open, setOpen] = useState(false)

    return (
        <Credenza
            open={open}
            onOpenChange={setOpen}
        >
            <CredenzaTrigger asChild>
                {children}
            </CredenzaTrigger>
            <CredenzaContent className="sm:max-w-md p-4 sm:p-6">
                <Suspense fallback={
                    <>
                        <CredenzaHeader>
                            <CredenzaTitle className="text-center text-2xl font-bold">
                                Loading...
                            </CredenzaTitle>
                        </CredenzaHeader>
                    </>
                }>
                    <AuthDialogContent setOpen={setOpen} />
                </Suspense>
            </CredenzaContent>
        </Credenza>
    )
}
