"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"

export function Header() {
  const { user, signOut } = useAuth()
  const router = useRouter()

  async function onLogout() {
    await signOut()
    router.replace("/login")
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <img src="/simple-icon.png" alt="BrightLearn logo" className="h-8 w-8 animate-gentle-tilt" />
              <span className="text-base md:text-lg font-semibold tracking-wide text-slate-900">BrightLearn</span>
            </Link>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
            <Link href="/catalog" className="hover:text-sky-700">Catalog</Link>
            <Link href="/sessions" className="hover:text-sky-700">Group Sessions</Link>
            {user && (
              <Link href={user.role === "teacher" ? "/teacher/dashboard" : "/dashboard"} className="hover:text-sky-700">Dashboard</Link>
            )}
          </nav>
          <div className="flex items-center gap-2">
            {user ? (
              <Button onClick={onLogout} variant="secondary" className="h-8 px-3" aria-label="Sign out">Logout</Button>
            ) : (
              <>
                <Link href="/login" className="hidden md:inline-block">
                  <Button variant="ghost" className="h-8 px-3" aria-label="Student login">Login</Button>
                </Link>
                <Link href="/teacher/login" className="hidden md:inline-block">
                  <Button className="h-8 px-3" aria-label="Teacher login">Teacher</Button>
                </Link>
                <Link href="/login" className="md:hidden">
                  <Button size="sm" className="h-8 px-3" aria-label="Open login">Login</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}


