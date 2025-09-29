"use client"

import type React from "react"

import { Protected } from "@/components/protected"
import { useAuth } from "@/hooks/use-auth"
import { useSessions } from "@/hooks/use-sessions"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SessionCard } from "@/components/session-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SessionsPage() {
  return (
    <Protected>
      <SessionsInner />
    </Protected>
  )
}

function SessionsInner() {
  const { user } = useAuth()
  const { sessions, create } = useSessions(user?.email)
  const [topic, setTopic] = useState("")
  const [date, setDate] = useState("")
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner")
  const [max, setMax] = useState(6)

  const isTeacher = user?.role === "teacher"

  function onCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!topic || !date) return
    create({ topic, date, level, max })
    setTopic("")
    setDate("")
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-balance text-2xl font-semibold text-slate-900">Group Sessions</h1>
      <p className="text-slate-600 mt-1">Create or join study sessions tailored to your level.</p>

      {isTeacher ? (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Create a session</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onCreate} className="grid gap-3 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Topic
                <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Algebra basics" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Date & time
                <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <div className="text-sm font-medium text-slate-700">
                Level
                <Select value={level} onValueChange={(v) => setLevel(v as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <label className="text-sm font-medium text-slate-700">
                Max participants
                <Input
                  type="number"
                  min={2}
                  max={20}
                  value={max}
                  onChange={(e) => setMax(Number.parseInt(e.target.value || "6"))}
                />
              </label>
              <div className="md:col-span-2">
                <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600">
                  Create session
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-6 rounded-md border bg-white/70 p-4 text-sm text-slate-700">
          Only teachers can create sessions. You can join any available session below.
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {sessions.map((s) => (
          <SessionCard key={s.id} session={s} />
        ))}
        {sessions.length === 0 ? <p className="text-slate-600">No sessions yet. Be the first to create one!</p> : null}
      </div>
    </main>
  )
}
