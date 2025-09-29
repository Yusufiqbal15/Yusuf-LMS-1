"use client"

import useSWR from "swr"
import { useEffect, useState } from "react"

type Quote = { text: string; author: string }

const fetcher = async (): Promise<Quote[]> => {
  const res = await fetch("/api/quotes")
  if (!res.ok) throw new Error("Failed to load quotes")
  return res.json()
}

export function Motivation() {
  const { data = [] } = useSWR<Quote[]>("/api/quotes", fetcher)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (data.length === 0) return
    const id = setInterval(() => setIndex((i) => (i + 1) % data.length), 4000)
    return () => clearInterval(id)
  }, [data.length])

  if (data.length === 0) return null
  const q = data[index]

  return (
    <figure className="rounded-lg border bg-white/70 p-4 text-slate-800 backdrop-blur">
      <blockquote className="text-pretty text-sm md:text-base">“{q.text}”</blockquote>
      <figcaption className="mt-1 text-xs text-slate-600">— {q.author}</figcaption>
    </figure>
  )
}
