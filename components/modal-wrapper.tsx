"use client"

import { ModalProvider } from "@/shared/modals"

export default function ModalWrapper({ children }: { children: React.ReactNode }) {
    return (
        <>
            <ModalProvider />
            {children}
        </>
    )
}