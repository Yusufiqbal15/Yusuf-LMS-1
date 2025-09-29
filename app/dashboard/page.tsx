"use client"

import { Suspense, useState } from "react"
import { UserPreferences } from "@/components/user-preferences"
import { Recommendations } from "@/components/recommendations"
import { Protected } from "@/components/protected"
import { Motivation } from "@/components/motivation"
import { Badges } from "@/components/badges"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { courses, type Course } from "@/lib/mock-data"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Assignments } from "@/components/assignments"

function PlanCard({
  name,
  price,
  desc,
  features,
  highlight = false,
}: {
  name: string
  price: string
  desc: string
  features: string[]
  highlight?: boolean
}) {
  return (
    <div
      className={`rounded-lg border p-5 ${highlight ? "outline outline-2 outline-sky-600 bg-white" : "bg-white/70"}`}
      aria-label={`${name} plan`}
    >
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-2xl font-bold mt-1">{price}</p>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
      <ul className="mt-3 grid gap-1 text-sm">
        {features.map((f) => (
          <li key={f} className="text-slate-700">
            • {f}
          </li>
        ))}
      </ul>
      <Button className="mt-4 bg-sky-600 hover:bg-sky-700" aria-label={`Select ${name} plan`}>
        Select {name}
      </Button>
    </div>
  )
}

export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [selected, setSelected] = useState<Course | null>(null)

  async function onSignOut() {
    await signOut()
    router.replace("/login")
  }

  return (
    <Protected>
      <main className="min-h-dvh px-4 py-8 mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-balance">
              {user?.email ? `Welcome, ${user.email.split("@")[0]}` : "Your Learning Dashboard"}
            </h1>
            <p className="text-muted-foreground mt-2 text-pretty">
              Select your interests and level. Recommendations adapt instantly.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <Motivation />
            <Button onClick={onSignOut} variant="secondary" className="mt-2">
              Sign out
            </Button>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <section className="md:col-span-1" aria-labelledby="preferences-title">
            <h2 id="preferences-title" className="sr-only">
              Preferences
            </h2>
            <UserPreferences />
          </section>
          <section className="md:col-span-2" aria-labelledby="recommendations-title">
            <h2 id="recommendations-title" className="text-xl font-semibold mb-3">
              Recommended for you
            </h2>
            <Suspense fallback={<div className="text-muted-foreground">Loading recommendations…</div>}>
              <Recommendations />
            </Suspense>
          </section>
        </div>

        <section className="mt-10" aria-labelledby="all-courses-title">
          <h2 id="all-courses-title" className="text-xl font-semibold mb-3">
            All Courses
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <div key={c.id} className="rounded-lg border bg-white/70 p-4">
                <h3 className="font-semibold text-pretty">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-600 capitalize">
                  Level: {c.level} • Rating: {c.rating.toFixed(1)}★ • {c.duration} • {c.lessons} lessons
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        onClick={() => setSelected(c)}
                        aria-label={`Open details for ${c.title}`}
                      >
                        View details
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{selected?.title ?? c.title}</DialogTitle>
                      </DialogHeader>
                      <div className="text-sm text-slate-700">
                        <p className="capitalize">Level: {selected?.level ?? c.level}</p>
                        <p>
                          Rating: {(selected?.rating ?? c.rating).toFixed(1)}★ • {selected?.duration ?? c.duration} •{" "}
                          {selected?.lessons ?? c.lessons} lessons
                        </p>
                        <p className="mt-2">Tags: {(selected?.tags ?? c.tags).slice(0, 6).join(", ")}</p>
                        <Button className="mt-4 bg-sky-600 hover:bg-sky-700">Enroll (demo)</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Link href="/catalog" aria-label={`Browse more like ${c.title}`}>
                    <Button className="bg-emerald-500 hover:bg-emerald-600">Browse more</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="plans-title">
          <h2 id="plans-title" className="text-xl font-semibold mb-3">
            Choose a plan
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <PlanCard
              name="Basic"
              price="$0"
              desc="Get started with core lessons."
              features={["Limited courses", "Community sessions", "Local progress"]}
            />
            <PlanCard
              name="Pro"
              price="$9/mo"
              desc="Unlock full catalog and personalization."
              features={["All courses", "Priority sessions", "Advanced personalization"]}
              highlight
            />
            <PlanCard
              name="Team"
              price="$29/mo"
              desc="For classrooms and study groups."
              features={["Team management", "Assignments", "Group analytics"]}
            />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="assignments-title">
          <h2 id="assignments-title" className="text-xl font-semibold mb-3">
            Assignments
          </h2>
          <Assignments />
        </section>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <section className="md:col-span-2" aria-labelledby="achievements-title">
            <h2 id="achievements-title" className="text-xl font-semibold mb-3">
              Achievements
            </h2>
            <Badges />
          </section>
          <aside className="md:col-span-1 rounded-lg border bg-white/70 p-4 backdrop-blur">
            <h3 className="font-semibold">Learn together</h3>
            <p className="mt-1 text-sm text-slate-600">
              Join a live group session to study with peers and stay motivated.
            </p>
            <Link href="/sessions" className="mt-3 inline-block">
              <Button className="bg-emerald-500 hover:bg-emerald-600">Explore group sessions</Button>
            </Link>
          </aside>
        </div>
      </main>
    </Protected>
  )
}
