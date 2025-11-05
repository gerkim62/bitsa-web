"use client"

import { useQueryState, parseAsStringLiteral } from "nuqs"

export default function AuthForms() {
  const [authType, setAuthType] = useQueryState("type", parseAsStringLiteral(["login", "register"]).withDefault("login"))
  return (
    <div>AuthForms</div>
  )
}