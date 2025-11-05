"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, type LoginData } from "@/features/auth/schemas/login"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field"

export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginData>({ resolver: zodResolver(LoginSchema) })

    const onSubmit = (data: LoginData) => {
        // TODO: wire to real login action
        // For now, just log
        console.log("login", data)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldContent>
                    <Input placeholder="you@example.com" {...register("email")} />
                </FieldContent>
                <FieldError errors={[errors.email]} />
            </Field>

            <Field>
                <FieldLabel>Password</FieldLabel>
                <FieldContent>
                    <PasswordInput placeholder="Your password" {...register("password")} />
                </FieldContent>
                <FieldError errors={[errors.password]} />
            </Field>

            <div>
                <button
                    type="submit"
                    className="inline-flex items-center rounded-md bg-primary px-3 py-1 text-sm text-primary-foreground"
                    disabled={isSubmitting}
                >
                    Sign in
                </button>
            </div>
        </form>
    )
}
