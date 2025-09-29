"use client"

import useSWR from "swr"
import { useCallback, useMemo } from "react"

export type Assignment = {
  id: string
  title: string
  details?: string
  due: string // ISO
  assignedTo?: string // student email
  createdBy: string // teacher email
  createdAt: string // ISO
}

const STORAGE_KEY = "elearn_assignments"

function loadAll(): Assignment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Assignment[]) : []
  } catch {
    return []
  }
}

function saveAll(list: Assignment[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function useAssignments(currentEmail?: string, role?: "student" | "teacher") {
  const { data, mutate } = useSWR<Assignment[]>("assignments", async () => loadAll(), {
    revalidateOnFocus: false,
  })

  const all = data ?? []

  const mine = useMemo(() => {
    if (!currentEmail) return []
    if (role === "teacher") {
      return all.filter((a) => a.createdBy === currentEmail)
    }
    return all.filter((a) => a.assignedTo === currentEmail)
  }, [all, currentEmail, role])

  const create = useCallback(
    async (payload: { title: string; details?: string; due: string; assignedTo?: string; createdBy: string }) => {
      const newItem: Assignment = {
        id: crypto.randomUUID(),
        title: payload.title,
        details: payload.details,
        due: payload.due,
        assignedTo: payload.assignedTo,
        createdBy: payload.createdBy,
        createdAt: new Date().toISOString(),
      }
      const next = [newItem, ...loadAll()]
      saveAll(next)
      await mutate(next, { revalidate: false })
      return newItem
    },
    [mutate],
  )

  const remove = useCallback(
    async (id: string) => {
      const next = loadAll().filter((a) => a.id !== id)
      saveAll(next)
      await mutate(next, { revalidate: false })
    },
    [mutate],
  )

  return { all, mine, create, remove }
}
