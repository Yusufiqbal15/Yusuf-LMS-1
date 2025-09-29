"use client"

import useSWR from "swr"

export type Session = {
  id: string
  topic: string
  level: "Beginner" | "Intermediate" | "Advanced"
  date: string // ISO
  participants: string[] // emails or ids
  max: number
}

const KEY = "elearn_sessions"

const fetcher = async (): Promise<Session[]> => {
  const raw = localStorage.getItem(KEY)
  return raw ? (JSON.parse(raw) as Session[]) : []
}

export function useSessions(currentUserEmail?: string) {
  const { data = [], mutate } = useSWR<Session[]>("sessions", fetcher)

  function persist(next: Session[]) {
    localStorage.setItem(KEY, JSON.stringify(next))
    mutate(next, { revalidate: false })
  }

  function create(input: Omit<Session, "id" | "participants">) {
    const newS: Session = {
      ...input,
      id: crypto.randomUUID(),
      participants: currentUserEmail ? [currentUserEmail] : [],
    }
    persist([newS, ...data])
  }

  function toggleJoin(id: string, userEmail: string) {
    const next = data.map((s) => {
      if (s.id !== id) return s
      const joined = s.participants.includes(userEmail)
      const canJoin = !joined && s.participants.length < s.max
      return {
        ...s,
        participants: joined
          ? s.participants.filter((p) => p !== userEmail)
          : canJoin
            ? [...s.participants, userEmail]
            : s.participants,
      }
    })
    persist(next)
  }

  return { sessions: data, create, toggleJoin }
}
