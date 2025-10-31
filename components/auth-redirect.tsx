"use client"

import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"

export function AuthRedirectOnHome() {
  const { user, isLoaded } = useAuth()
  const router = useRouter()
  const didRedirectRef = useRef(false)

  useEffect(() => {
    if (!isLoaded || !user || didRedirectRef.current) return
    didRedirectRef.current = true
    const dest = user.role === "teacher" ? "/teacher/dashboard" : "/dashboard"
    router.replace(dest)
  }, [user, router, isLoaded])

  return null
}


