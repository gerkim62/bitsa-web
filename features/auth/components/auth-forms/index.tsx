"use client"

import { useQueryState, parseAsStringLiteral } from "nuqs"
import LoginForm from "./login"
import SignupForm from "./signup"
import { AuthFormProps } from "./types"

export default function AuthForms(
  { onFinish }: AuthFormProps
) {
  const [authType, setAuthType] = useQueryState("auth", parseAsStringLiteral(["login", "register"]).withDefault("login"))

  return (
    <div className="space-y-4">
      {authType === "login" ? (
        <LoginForm
          onFinish={onFinish}
        />
      ) : (
          <SignupForm
            onFinish={onFinish}
          />
      )}
      <div className="text-center">
        {authType === "login" ? (
          <>
            <span className="text-muted-foreground">Don&apos;t have an account? </span>
            <button
              type="button"
              onClick={() => setAuthType("register")}
              className="text-primary hover:underline font-medium"
            >
              Create account
            </button>
          </>
        ) : (
            <>
            <span className="text-muted-foreground">Already have an account? </span>
            <button
              type="button"
              onClick={() => setAuthType("login")}
              className="text-primary hover:underline font-medium"
            >
              Sign in
            </button>
          </>
        )}
      </div>
    </div>
  )
}