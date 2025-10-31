"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const router = useRouter()
  const { user, signIn, isLoaded } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const didRedirectRef = useRef(false)

  useEffect(() => {
    if (!isLoaded) return
    if (user && !didRedirectRef.current) {
      didRedirectRef.current = true
      const dest = user.role === "teacher" ? "/teacher/dashboard" : "/dashboard"
      router.replace(dest)
    }
  }, [user, router, isLoaded])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await signIn(email, password, "student")
      if (!didRedirectRef.current) {
        didRedirectRef.current = true
        router.replace("/dashboard")
      }
    } catch (err: any) {
      setError(err?.message || "Sign-in failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-balance">Welcome back</CardTitle>
          <CardDescription>Sign in to continue your learning journey.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <label className="text-sm font-medium text-slate-700">
              Email
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Password
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </label>
            {error ? (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
            <Button type="submit" disabled={loading} className="bg-sky-600 hover:bg-sky-700">
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          <p className="mt-4 text-xs text-slate-500">
            Demo authentication only. For production, connect Supabase or your auth provider.
          </p>
        </CardContent>
      </Card>
      <div className="mt-4 text-center text-sm text-slate-600">
        Are you a teacher?{" "}
        <a href="/teacher/login" className="text-primary underline underline-offset-4">
          Sign in here
        </a>
      </div>
    </main>
  )
}
