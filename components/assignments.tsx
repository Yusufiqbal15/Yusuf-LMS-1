"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { useAssignments } from "@/hooks/use-assignments"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea" // exists in ui directory
import { Separator } from "@/components/ui/separator"

export function Assignments() {
  const { user } = useAuth()
  const role = user?.role
  const email = user?.email
  const { mine, create, remove } = useAssignments(email, role)

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [due, setDue] = useState("")
  const [assignedTo, setAssignedTo] = useState("")

  async function onCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!user?.email || !title || !due) return
    await create({
      title,
      details: details || undefined,
      due,
      assignedTo: role === "teacher" ? assignedTo || undefined : user.email,
      createdBy: user.email,
    })
    setTitle("")
    setDetails("")
    setDue("")
    setAssignedTo("")
  }

  const isTeacher = role === "teacher"

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isTeacher ? "Assignments (Teacher)" : "Your Assignments"}</CardTitle>
      </CardHeader>
      <CardContent>
        {isTeacher ? (
          <form onSubmit={onCreate} className="grid gap-3 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Title
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Homework: Algebra Set 1" />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Due
              <Input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
            </label>
            <label className="md:col-span-2 text-sm font-medium text-slate-700">
              Details
              <Textarea value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Include Q1–Q8" />
            </label>
            <label className="md:col-span-2 text-sm font-medium text-slate-700">
              Assign to (student email, optional)
              <Input
                type="email"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                placeholder="student@example.com"
              />
            </label>
            <div className="md:col-span-2">
              <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600">
                Create assignment
              </Button>
            </div>
          </form>
        ) : (
          <p className="text-sm text-slate-600">Assignments targeted to your email will appear below.</p>
        )}

        <Separator className="my-4" />

        <ul className="grid gap-3">
          {mine.map((a) => (
            <li key={a.id} className="rounded-md border bg-white/70 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-xs text-slate-600">
                    Due: {a.due} {a.assignedTo ? `• For: ${a.assignedTo}` : ""}
                  </p>
                  {a.details ? <p className="mt-1 text-sm text-slate-700">{a.details}</p> : null}
                </div>
                {isTeacher ? (
                  <Button variant="secondary" className="h-8 px-3" onClick={() => remove(a.id)}>
                    Remove
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
          {mine.length === 0 ? (
            <li className="text-sm text-slate-600">
              {isTeacher ? "No assignments yet." : "No assignments assigned to you yet."}
            </li>
          ) : null}
        </ul>
      </CardContent>
    </Card>
  )
}
