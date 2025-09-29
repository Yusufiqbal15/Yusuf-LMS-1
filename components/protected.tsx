"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export function Protected({
  children,
  roles,
}: {
  children: React.ReactNode
  roles?: Array<"student" | "teacher">
}) {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (roles && user && !roles.includes(user.role)) {
      router.replace("/dashboard")
    }
  }, [user, router, roles])

  if (!user) return null
  if (roles && user && !roles.includes(user.role)) return null
  return <>{children}</>
}
