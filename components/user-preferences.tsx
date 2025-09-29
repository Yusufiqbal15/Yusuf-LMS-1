"use client"

import { useEffect, useState } from "react"
import { TOPICS, LEVELS } from "@/lib/mock-data"

const STORAGE_KEY = "elprefs"

export function UserPreferences() {
  const [interests, setInterests] = useState<string[]>([])
  const [level, setLevel] = useState<string>(LEVELS[0])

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

  useEffect(() => {
    try {
      const payload = JSON.stringify({ interests, level })
      window.localStorage.setItem(STORAGE_KEY, payload)
    } catch {}
  }, [interests, level])

  const toggleTopic = (topic: string) => {
    setInterests((prev) => (prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]))
  }

  return (
    <div className="rounded-lg border border-border p-4 bg-card">
      <h3 className="text-lg font-semibold mb-3">Your Preferences</h3>
      <div>
        <p className="text-sm font-medium mb-2">Interests</p>
        <div className="grid grid-cols-2 gap-2">
          {TOPICS.map((t) => (
            <label key={t} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={interests.includes(t)}
                onChange={() => toggleTopic(t)}
                aria-label={`Toggle interest ${t}`}
              />
              <span className="text-sm capitalize">{t}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium mb-2">Level</p>
        <select
          className="border border-border rounded-md bg-input px-3 py-2 w-full"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          aria-label="Select level"
        >
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <p className="text-xs text-muted-foreground mt-4">
        Your selections are saved locally to personalize recommendations.
      </p>
    </div>
  )
}
