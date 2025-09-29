import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-background border-b border-border">
      <div className="px-4 py-12 md:py-20 mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-semibold text-balance">
            Personalized E‑Learning with Adaptive Recommendations
          </h1>
          <p className="mt-4 text-muted-foreground text-pretty">
            Learn smarter, not harder. Tell us your interests and level—your dashboard adapts instantly with the best
            next steps.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-primary-foreground font-medium hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Start learning now"
            >
              Start Learning
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-foreground font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Browse the course catalog"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
