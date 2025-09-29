"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"

export function Footer() {
  const { user, signOut } = useAuth()
  const router = useRouter()

  async function onLogout() {
    await signOut()
    router.replace("/login")
  }

  return (
    <footer className="border-t bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-balance text-xl font-semibold text-slate-900">BrightLearn</h3>
            <p className="text-slate-600 text-sm">
              Personalized learning with adaptive recommendations and group study.
            </p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-700">
            <a href="/catalog" className="hover:text-sky-700" aria-label="Open the course catalog">
              Catalog
            </a>
            <a href="/sessions" className="hover:text-sky-700" aria-label="Open group sessions">
              Group Sessions
            </a>
            {user ? (
              <>
                <a href="/dashboard" className="hover:text-sky-700" aria-label="Open dashboard">
                  Dashboard
                </a>
                <Button onClick={onLogout} variant="secondary" className="h-8 px-3" aria-label="Sign out">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <a href="/login" className="hover:text-sky-700" aria-label="Student login">
                  Student Login
                </a>
                <a href="/teacher/login" className="hover:text-sky-700" aria-label="Teacher login">
                  Teacher Login
                </a>
              </>
            )}
          </nav>
        </div>
        <div className="mt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} BrightLearn. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
