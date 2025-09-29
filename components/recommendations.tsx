"use client"

import useSWR from "swr"
import { useEffect, useState } from "react"
import { CourseCard } from "@/components/course-card"
import type { Course } from "@/lib/mock-data"

const STORAGE_KEY = "elprefs"
const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function Recommendations() {
  const [level, setLevel] = useState<string>("beginner")
  const [interests, setInterests] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed?.interests)) setInterests(parsed.interests)
        if (typeof parsed?.level === "string") setLevel(parsed.level)
      }
    } catch {}
  }, [])

  const params = new URLSearchParams()
  if (interests.length) params.set("interests", interests.join(","))
  if (level) params.set("level", level)

  const { data, error, isLoading } = useSWR<{ items: Course[] }>(`/api/recommendations?${params.toString()}`, fetcher, {
    revalidateOnFocus: false,
  })

  if (isLoading) {
    return <div className="text-muted-foreground">Loading recommendations…</div>
  }
  if (error) {
    return <div className="text-destructive">Failed to load recommendations.</div>
  }

  const items = data?.items ?? []
  if (!items.length) {
    return <div className="text-muted-foreground">No recommendations yet. Select some interests.</div>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
      {items.map((c) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  )
}
