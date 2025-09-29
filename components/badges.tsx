"use client"

import { useEffect, useMemo, useState } from "react"
import { Card } from "@/components/ui/card"

type Badge = { id: string; title: string; desc: string; color: string }

export function Badges() {
  const [progress, setProgress] = useState({ logins: 0, sessionsJoined: 0, days: 1 })

  useEffect(() => {
    // Load tracked progress from localStorage
    const raw = localStorage.getItem("elearn_progress")
    const p = raw ? JSON.parse(raw) : { logins: 1, sessionsJoined: 0, days: 1 }
    setProgress(p)
  }, [])

  const badges = useMemo<Badge[]>(() => {
    const items: Badge[] = []
    if (progress.logins >= 1)
      items.push({
        id: "starter",
        title: "Day One Starter",
        desc: "Your journey begins!",
        color: "bg-sky-100 text-sky-800",
      })
    if (progress.sessionsJoined >= 1)
      items.push({
        id: "teammate",
        title: "Team Player",
        desc: "Joined your first session",
        color: "bg-emerald-100 text-emerald-800",
      })
    if (progress.days >= 3)
      items.push({
        id: "streak3",
        title: "3-Day Streak",
        desc: "Consistency is key",
        color: "bg-amber-100 text-amber-800",
      })
    return items
  }, [progress])

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {badges.map((b) => (
        <Card key={b.id} className={`p-4 ${b.color}`}>
          <div className="font-semibold">{b.title}</div>
          <p className="text-sm opacity-80">{b.desc}</p>
        </Card>
      ))}
      {badges.length === 0 ? (
        <p className="text-sm text-slate-600">Earn badges by learning and collaborating!</p>
      ) : null}
    </div>
  )
}
