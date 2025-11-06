"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { SignupSchema, type SignupData } from "@/features/auth/schemas/signup"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldContent, FieldError } from "@/components/ui/field"
import { PasswordInput, PasswordInputStrengthChecker } from "@/components/ui/password-input"
import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { AuthFormProps } from "./types"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"

export default function SignupForm(
  {
    onFinish
  }: AuthFormProps
) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupData>({ resolver: zodResolver(SignupSchema) })

  const onSubmit = async (data: SignupData) => {
    try {
      const result = await authClient.signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
        role: "REGULAR",
      })

      if (result.error) {
        toast.error(result.error.message || "Signup failed")
        return
      }

      toast.success("Account created successfully!")
      onFinish?.()
    } catch {
      toast.error("An unexpected error occurred")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldContent>
          <Input placeholder="" {...register("name")} />
        </FieldContent>
        <FieldError errors={[errors.name]} />
      </Field>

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
          <PasswordInput {...register("password")}>
            <PasswordInputStrengthChecker />
          </PasswordInput>
        </FieldContent>
        <FieldError errors={[errors.password]} />
      </Field>

      <Field>
        <FieldLabel>Confirm Password</FieldLabel>
        <FieldContent>
          <PasswordInput {...register("confirmPassword")} />
        </FieldContent>
        <FieldError errors={[errors.confirmPassword]} />
      </Field>

      <Button className="w-full" type="submit" disabled={isSubmitting}>
        <LoadingSwap isLoading={isSubmitting}>
          Create account
        </LoadingSwap>
      </Button>
    </form>
  )
}

