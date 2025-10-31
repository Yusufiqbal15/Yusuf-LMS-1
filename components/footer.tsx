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
    <footer className="relative border-t bg-gradient-to-b from-white/80 to-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_200px_at_80%_-40%,rgba(14,165,233,0.08),transparent),radial-gradient(300px_200px_at_20%_120%,rgba(16,185,129,0.08),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img src="/simple-icon.png" alt="BrightLearn logo" className="h-8 w-8 animate-gentle-tilt" />
              <h3 className="text-xl font-semibold text-slate-900">BrightLearn</h3>
            </div>
            <p className="mt-3 text-sm text-slate-600">Personalized learning with adaptive recommendations and group study.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li><a className="hover:text-sky-700" href="/catalog">Course Catalog</a></li>
              <li><a className="hover:text-sky-700" href="/sessions">Group Sessions</a></li>
              <li>
                <a className="hover:text-sky-700" href={user ? (user.role === "teacher" ? "/teacher/dashboard" : "/dashboard") : "/login"}>
                  Dashboard
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Account</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {user ? (
                <li>
                  <Button onClick={onLogout} variant="secondary" className="h-8 px-3" aria-label="Sign out">Sign out</Button>
                </li>
              ) : (
                <>
                  <li><a className="hover:text-sky-700" href="/login">Student Login</a></li>
                  <li><a className="hover:text-sky-700" href="/teacher/login">Teacher Login</a></li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Stay updated</h4>
            <p className="mt-3 text-sm text-slate-600">Get product news and study tips.</p>
            <form className="mt-3 flex max-w-sm items-center gap-2">
              <input type="email" placeholder="you@example.com" className="h-9 w-full rounded-md border px-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500" aria-label="Email address" />
              <Button className="h-9 px-3">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} BrightLearn. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#" className="hover:text-slate-700">Terms</a>
            <a href="#" className="hover:text-slate-700">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
