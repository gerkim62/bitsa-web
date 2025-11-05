"use client"

import { useQueryState, parseAsStringLiteral } from "nuqs"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import AuthForms from "./auth-forms"

interface AuthDialogProps {
    children: React.ReactNode
}

export default function AuthDialog({ children }: AuthDialogProps) {
    const [authType] = useQueryState("auth", parseAsStringLiteral(["login", "register"]).withDefault("login"))

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-center text-2xl font-bold">
                        {authType === "login" ? "Welcome Back" : "Create Account"}
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        {authType === "login" ? "Sign in to your account" : "Join us today"}
                    </DialogDescription>
                </DialogHeader>
                <AuthForms />
            </DialogContent>
        </Dialog>
    )
}
