"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, type LoginData } from "@/features/auth/schemas/login"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { AuthFormProps } from "./types"

export default function LoginForm(
    { onFinish }: AuthFormProps
) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginData>({ resolver: zodResolver(LoginSchema) })

    const onSubmit = (data: LoginData) => {
        // TODO: wire to real login action
        // For now, just log
        console.log("login", data)

        onFinish?.()
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldContent>
                    <Input placeholder="" {...register("email")} />
                </FieldContent>
                <FieldError errors={[errors.email]} />
            </Field>

            <Field>
                <FieldLabel>Password</FieldLabel>
                <FieldContent>
                    <PasswordInput {...register("password")} />
                </FieldContent>
                <FieldError errors={[errors.password]} />
            </Field>

            <LoadingSwap isLoading={isSubmitting}>
                <Button className="w-full" type="submit">
                    Sign in
                </Button>
            </LoadingSwap>
        </form>
    )
}
