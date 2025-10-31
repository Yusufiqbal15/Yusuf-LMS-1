"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

type User = { id: string; email: string; name?: string; role: "student" | "teacher" }

const STORAGE_KEY = "elearn_user"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {}
    setIsLoaded(true)
  }, [])

  const signIn = useCallback(async (email: string, password: string, role: "student" | "teacher" = "student") => {
    if (!email || !password) throw new Error("Email and password are required")
    const prev = localStorage.getItem(STORAGE_KEY)
    const prevUser = prev ? (JSON.parse(prev) as User) : null
    const newUser: User = {
      id: prevUser?.id || crypto.randomUUID(),
      email,
      role,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    setUser(newUser)
    return newUser
  }, [])

  const signOut = useCallback(async () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  return useMemo(() => ({ user, signIn, signOut, isLoaded }), [user, signIn, signOut, isLoaded])
}
