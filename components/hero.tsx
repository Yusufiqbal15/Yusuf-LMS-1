import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-background border-b border-border">
      <div className="px-4 py-12 md:py-20 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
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
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_200px_at_70%_-20%,rgba(14,165,233,0.15),transparent),radial-gradient(300px_200px_at_20%_120%,rgba(16,185,129,0.12),transparent)]" />
            <div className="relative rounded-xl border bg-card/80 backdrop-blur p-4 md:p-6 shadow-sm">
              <div className="mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-lg">
                <img
                  src="/students-studying.svg"
                  alt="Children students studying together"
                  className="h-full w-full object-cover animate-float-slow"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>Focused study session in progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
