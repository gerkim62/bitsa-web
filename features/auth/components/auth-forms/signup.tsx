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

  const onSubmit = (data: SignupData) => {
    // TODO: wire to real signup action
    // For now, just log
    console.log("signup", data)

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

          <LoadingSwap isLoading={isSubmitting}>
              <Button className="w-full" type="submit">
          Create account
              </Button>
          </LoadingSwap>
    </form>
  )
}

