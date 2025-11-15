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
import { X } from "lucide-react"
import { useRouter } from "nextjs-toploader/app"
import SocialSignIn from "../social-signin"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown } from "lucide-react"

export default function SignupForm(
  { onFinish }: AuthFormProps
) {
  const [serverError, setServerError] = React.useState<string | null>(null)
  const [isCredentialsOpen, setIsCredentialsOpen] = React.useState(false)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupData>({ resolver: zodResolver(SignupSchema) })

  const onSubmit = async (data: SignupData) => {
    setServerError(null)

    try {
      const result = await authClient.signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
        role: "REGULAR",
        image: `https://api.dicebear.com/9.x/adventurer/svg?seed=${data.name}`
      })

      if (result.error) {
        const errorMessage = result.error.message || "Signup failed"
        setServerError(errorMessage)
        toast.error(errorMessage)
        return
      }

      toast.success("Account created successfully! Please check your email to verify your account.")
      onFinish?.()
      router.push(`/verify-email?email=${encodeURIComponent(data.email)}`)
    } catch {
      const errorMessage = "An unexpected error occurred"
      setServerError(errorMessage)
      toast.error(errorMessage)
    }
  }

  return (
    <div className="grid gap-3">
      <SocialSignIn onSuccess={onFinish} />

      <Collapsible open={isCredentialsOpen} onOpenChange={setIsCredentialsOpen}>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <CollapsibleTrigger asChild>
              <button
                type="button"
                className="flex items-center bg-background px-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Continue with email</span>
                <ChevronDown
                  className={`ml-1 h-3 w-3 transition-transform duration-200 ${
                    isCredentialsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </CollapsibleTrigger>
          </div>
        </div>

        <CollapsibleContent className="space-y-3">

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
      {serverError && (
        <div className="relative rounded-lg border border-destructive bg-destructive/10 p-3">
          <button
            type="button"
            onClick={() => setServerError(null)}
            className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            aria-label="Close error message"
          >
            <X className="h-4 w-4" />
          </button>
          <FieldError className="pr-6">
            {serverError}
          </FieldError>
        </div>
      )}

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
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

