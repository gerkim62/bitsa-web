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
    doFullRefreshOnSuccess?: boolean
    onSuccess?: () => void
}

interface AuthDialogContentProps {
    setOpen: (value: boolean) => void
    doFullRefreshOnSuccess?: boolean
    onSuccess?: () => void
    router: ReturnType<typeof useRouter>
}

function AuthDialogContent({ setOpen, doFullRefreshOnSuccess, onSuccess, router }: AuthDialogContentProps) {
    const [authType] = useQueryState("auth", parseAsStringLiteral(["login", "register", "forgot-password"]).withDefault("login"))

    return (
        <>
            <CredenzaHeader>
                <CredenzaTitle className="text-center text-2xl font-bold">
                    {authType === "login" ? "Welcome Back" : authType === "register" ? "Create Account" : "Password Recovery"}
                </CredenzaTitle>
                <CredenzaDescription className="text-center">
                    {authType === "login" ? "Sign in to your account" : authType === "register" ? "Join us today" : "Get back into your account"}
                </CredenzaDescription>
            </CredenzaHeader>
            <AuthForms
                onFinish={() => {
                    setOpen(false);
                    if (onSuccess) {
                        onSuccess();
                    } else if (doFullRefreshOnSuccess) {
                        window.location.reload();
                    } else {
                        router.refresh();
                    }
                }}
            />
        </>
    )
}

export default function AuthDialog({ children, doFullRefreshOnSuccess, onSuccess }: AuthDialogProps) {
    const [open, setOpen] = useState(false)
    const router = useRouter();

    return (
        <div>
            <div
                className="__auth-dialog-trigger"
                onClick={() => setOpen(true)}
            >
                {children}
            </div>
            <Credenza
                open={open}
                onOpenChange={setOpen}
            >
                <CredenzaTrigger
                    className="__auth-dialog-trigger nth-2:hidden"
                    asChild
                >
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
                        <AuthDialogContent setOpen={setOpen} doFullRefreshOnSuccess={doFullRefreshOnSuccess} onSuccess={onSuccess} router={router} />
                    </Suspense>
                </CredenzaContent>
            </Credenza>
        </div>
    )
}
