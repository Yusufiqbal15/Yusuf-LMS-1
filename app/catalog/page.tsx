"use client"

import { useMemo, useState } from "react"
import { courses, TOPICS, LEVELS } from "@/lib/mock-data"
import { CourseCard } from "@/components/course-card"

export default function CatalogPage() {
  const [topic, setTopic] = useState<string>("all")
  const [level, setLevel] = useState<string>("all")

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const topicOk = topic === "all" ? true : c.tags.includes(topic)
      const levelOk = level === "all" ? true : c.level === level
      return topicOk && levelOk
    })
  }, [topic, level])

  return (
    <main className="min-h-dvh px-4 py-8 mx-auto max-w-6xl">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold text-balance">Course Catalog</h1>
        <p className="text-muted-foreground mt-2">Explore our curated learning paths.</p>
      </header>

      <div className="flex flex-wrap gap-3 items-center mb-6">
        <label className="text-sm font-medium">Topic</label>
        <select
          className="border border-border rounded-md bg-input px-3 py-2"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          aria-label="Filter by topic"
        >
          <option value="all">All</option>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <label className="text-sm font-medium ml-4">Level</label>
        <select
          className="border border-border rounded-md bg-input px-3 py-2"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          aria-label="Filter by level"
        >
          <option value="all">All</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </main>
  )
}
