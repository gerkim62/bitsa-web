"use client"

import { useQueryState, parseAsStringLiteral } from "nuqs"
import LoginForm from "./login"
import SignupForm from "./signup"

export default function AuthForms() {
  const [authType, setAuthType] = useQueryState("auth", parseAsStringLiteral(["login", "register"]).withDefault("login"))

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      {authType === "login" ? (
        <div className="space-y-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to your account</p>
          </div>
          <LoginForm />
          <div className="text-center text-sm">
            <span className="text-muted-foreground">Don&apos;t have an account? </span>
            <button
              type="button"
              onClick={() => setAuthType("register")}
              className="text-primary hover:underline"
            >
              Create one
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Create Account</h1>
            <p className="text-muted-foreground">Join us today</p>
          </div>
          <SignupForm />
          <div className="text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <button
              type="button"
              onClick={() => setAuthType("login")}
              className="text-primary hover:underline"
            >
              Sign in
            </button>
          </div>
        </div>
      )}
    </div>
  )
}