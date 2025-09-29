import { type NextRequest, NextResponse } from "next/server"
import { courses } from "@/lib/mock-data"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const interestsRaw = (searchParams.get("interests") || "").trim()
  const level = (searchParams.get("level") || "").trim().toLowerCase()

  const interests = interestsRaw
    ? interestsRaw
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    : []

  const scored = courses.map((c) => {
    const tagOverlap = interests.length ? c.tags.filter((t) => interests.includes(t.toLowerCase())).length : 0
    const levelBoost = level && c.level.toLowerCase() === level ? 1.5 : 0
    const ratingWeight = c.rating / 5 // 0..1

    const score = tagOverlap * 2 + levelBoost + ratingWeight
    return { course: c, score }
  })

  const items = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((s) => s.course)

  return NextResponse.json({ items })
}
