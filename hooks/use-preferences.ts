"use client"

import useSWR from "swr"

export type Preferences = {
  level: "Beginner" | "Intermediate" | "Advanced"
  interests: string[]
  goal?: string
}

const KEY = "elearn_preferences"

const fetcher = async () => {
  const raw = localStorage.getItem(KEY)
  return raw
    ? (JSON.parse(raw) as Preferences)
    : ({ level: "Beginner", interests: ["Math"], goal: "Build strong fundamentals" } as Preferences)
}

export function usePreferences() {
  const { data, mutate } = useSWR<Preferences>("preferences", fetcher, { fallbackData: undefined })

  function save(p: Preferences) {
    localStorage.setItem(KEY, JSON.stringify(p))
    mutate(p, { revalidate: false })
  }

  return { preferences: data, save }
}
