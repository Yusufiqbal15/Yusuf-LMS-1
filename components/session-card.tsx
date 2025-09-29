"use client"

import { useAuth } from "@/hooks/use-auth"
import { useSessions, type Session } from "@/hooks/use-sessions"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function SessionCard({ session }: { session: Session }) {
  const { user } = useAuth()
  const { toggleJoin } = useSessions(user?.email)
  const youJoined = user?.email ? session.participants.includes(user.email) : false
  const spotsLeft = session.max - session.participants.length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty">{session.topic}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-600">Level: {session.level}</p>
        <p className="text-sm text-slate-600">When: {new Date(session.date).toLocaleString()}</p>
        <p className="text-sm text-slate-600">
          {session.participants.length} joined • {spotsLeft} spots left
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-end">
        <Button
          variant={youJoined ? "secondary" : "default"}
          className={youJoined ? "" : "bg-sky-600 hover:bg-sky-700"}
          onClick={() => user?.email && toggleJoin(session.id, user.email)}
          disabled={!user?.email}
        >
          {youJoined ? "Leave" : "Join"}
        </Button>
      </CardFooter>
    </Card>
  )
}
