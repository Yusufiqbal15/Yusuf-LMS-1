"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function TeacherDashboardPage() {
  const { user, isLoaded } = useAuth()
  const router = useRouter()
  const userKey = user?.id ? `teacher_${user.id}` : "teacher_demo"

  type ClassItem = { id: string; name: string }
  type SessionItem = { id: string; title: string; datetime: string }
  type AssignmentItem = { id: string; title: string; due: string; classId: string }

  const [classes, setClasses] = useState<ClassItem[]>([])
  const [sessions, setSessions] = useState<SessionItem[]>([])
  const [assignments, setAssignments] = useState<AssignmentItem[]>([])

  const [newClassName, setNewClassName] = useState("")
  const [sessionOpen, setSessionOpen] = useState(false)
  const [sessionTitle, setSessionTitle] = useState("")
  const [sessionDate, setSessionDate] = useState("")
  const [assignmentOpen, setAssignmentOpen] = useState(false)
  const [assignmentTitle, setAssignmentTitle] = useState("")
  const [assignmentDue, setAssignmentDue] = useState("")
  const [assignmentClassId, setAssignmentClassId] = useState("")

  function storageKey(suffix: string) {
    return `${userKey}_${suffix}`
  }

  useEffect(() => {
    if (!isLoaded || !user) return
    try {
      const c = localStorage.getItem(storageKey("classes"))
      const s = localStorage.getItem(storageKey("sessions"))
      const a = localStorage.getItem(storageKey("assignments"))
      if (c) setClasses(JSON.parse(c))
      if (s) setSessions(JSON.parse(s))
      if (a) setAssignments(JSON.parse(a))
    } catch {}
  }, [isLoaded, user])

  function saveAll(next?: Partial<{ c: ClassItem[]; s: SessionItem[]; a: AssignmentItem[] }>) {
    const nextClasses = next?.c ?? classes
    const nextSessions = next?.s ?? sessions
    const nextAssignments = next?.a ?? assignments
    localStorage.setItem(storageKey("classes"), JSON.stringify(nextClasses))
    localStorage.setItem(storageKey("sessions"), JSON.stringify(nextSessions))
    localStorage.setItem(storageKey("assignments"), JSON.stringify(nextAssignments))
  }

  function addClass() {
    const name = newClassName.trim()
    if (!name) return
    const item: ClassItem = { id: crypto.randomUUID(), name }
    const next = [item, ...classes]
    setClasses(next)
    saveAll({ c: next })
    setNewClassName("")
  }

  function removeClass(id: string) {
    const next = classes.filter((c) => c.id !== id)
    setClasses(next)
    // also unlink assignments
    const nextA = assignments.filter((a) => a.classId !== id)
    setAssignments(nextA)
    // persist both updates together to avoid overwriting
    saveAll({ c: next, a: nextA })
  }

  function scheduleSession() {
    const title = sessionTitle.trim()
    if (!title || !sessionDate) return
    const item: SessionItem = { id: crypto.randomUUID(), title, datetime: sessionDate }
    const next = [item, ...sessions]
    setSessions(next)
    saveAll({ s: next })
    setSessionTitle("")
    setSessionDate("")
    setSessionOpen(false)
  }

  function createAssignment() {
    const title = assignmentTitle.trim()
    if (!title || !assignmentDue || !assignmentClassId) return
    const item: AssignmentItem = {
      id: crypto.randomUUID(),
      title,
      due: assignmentDue,
      classId: assignmentClassId,
    }
    const next = [item, ...assignments]
    setAssignments(next)
    saveAll({ a: next })
    setAssignmentTitle("")
    setAssignmentDue("")
    setAssignmentClassId("")
    setAssignmentOpen(false)
  }

  const stats = useMemo(() => {
    const upcoming = sessions.filter((s) => new Date(s.datetime).getTime() > Date.now()).length
    const dueSoon = assignments.filter((a) => new Date(a.due).getTime() - Date.now() < 1000 * 60 * 60 * 24 * 7).length
    return { classCount: classes.length, upcomingSessions: upcoming, dueSoon }
  }, [classes.length, sessions, assignments])

  useEffect(() => {
    if (!isLoaded) return
    if (!user) {
      router.replace("/teacher/login")
      return
    }
    if (user.role !== "teacher") {
      router.replace("/dashboard")
    }
  }, [user, router, isLoaded])

  return (
    <main className="min-h-dvh px-4 py-8 mx-auto max-w-6xl">
      <h1 className="text-2xl md:text-3xl font-semibold text-balance">Teacher Dashboard</h1>
      <p className="text-muted-foreground mt-2">Welcome back. Manage classes, sessions, and assignments.</p>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-card p-4">
          <div className="text-sm text-muted-foreground">Classes</div>
          <div className="text-2xl font-bold">{stats.classCount}</div>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="text-sm text-muted-foreground">Upcoming Sessions</div>
          <div className="text-2xl font-bold">{stats.upcomingSessions}</div>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="text-sm text-muted-foreground">Assignments Due Soon</div>
          <div className="text-2xl font-bold">{stats.dueSoon}</div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <section className="rounded-lg border bg-card p-4 md:col-span-1">
          <h2 className="font-medium">Classes</h2>
          <p className="text-sm text-muted-foreground mt-1">Create and manage your classes.</p>
          <div className="mt-3 flex gap-2">
            <Input
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addClass()
              }}
              placeholder="New class name"
            />
            <Button onClick={addClass} disabled={!newClassName.trim()} className="bg-sky-600 hover:bg-sky-700">Add</Button>
          </div>
          <ul className="mt-4 space-y-2">
            {classes.map((c) => (
              <li key={c.id} className="flex items-center justify-between rounded-md border bg-white/70 px-3 py-2">
                <span>{c.name}</span>
                <Button variant="secondary" onClick={() => removeClass(c.id)} className="h-8 px-3">Remove</Button>
              </li>
            ))}
            {!classes.length && <li className="text-sm text-muted-foreground">No classes yet.</li>}
          </ul>
        </section>

        <section className="rounded-lg border bg-card p-4 md:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-medium">Group Sessions</h2>
              <p className="text-sm text-muted-foreground">Schedule upcoming study sessions.</p>
            </div>
            <Dialog open={sessionOpen} onOpenChange={setSessionOpen}>
              <DialogTrigger asChild>
                <Button className="bg-emerald-500 hover:bg-emerald-600">Schedule</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Schedule a session</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input value={sessionTitle} onChange={(e) => setSessionTitle(e.target.value)} placeholder="Session title" />
                  <Input type="datetime-local" value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} />
                  <Button onClick={scheduleSession} className="bg-emerald-500 hover:bg-emerald-600">Save</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <ul className="mt-4 space-y-2">
            {sessions.map((s) => (
              <li key={s.id} className="rounded-md border bg-white/70 px-3 py-2">
                <div className="font-medium">{s.title}</div>
                <div className="text-xs text-muted-foreground">{new Date(s.datetime).toLocaleString()}</div>
              </li>
            ))}
            {!sessions.length && <li className="text-sm text-muted-foreground">No sessions scheduled.</li>}
          </ul>
        </section>

        <section className="rounded-lg border bg-card p-4 md:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-medium">Assignments</h2>
              <p className="text-sm text-muted-foreground">Create assignments for classes.</p>
            </div>
            <Dialog open={assignmentOpen} onOpenChange={setAssignmentOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:opacity-95">Create</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>New assignment</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input value={assignmentTitle} onChange={(e) => setAssignmentTitle(e.target.value)} placeholder="Assignment title" />
                  <Input type="date" value={assignmentDue} onChange={(e) => setAssignmentDue(e.target.value)} />
                  <select className="w-full rounded-md border bg-input px-3 py-2" value={assignmentClassId} onChange={(e) => setAssignmentClassId(e.target.value)} aria-label="Select class">
                    <option value="">Select class…</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <Button onClick={createAssignment} className="bg-primary hover:opacity-95">Save</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <ul className="mt-4 space-y-2">
            {assignments.map((a) => (
              <li key={a.id} className="rounded-md border bg-white/70 px-3 py-2">
                <div className="font-medium">{a.title}</div>
                <div className="text-xs text-muted-foreground">Due {new Date(a.due).toLocaleDateString()} • {classes.find((c) => c.id === a.classId)?.name ?? "Unknown class"}</div>
              </li>
            ))}
            {!assignments.length && <li className="text-sm text-muted-foreground">No assignments yet.</li>}
          </ul>
        </section>
      </div>
    </main>
  )
}


