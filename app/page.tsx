import Link from "next/link"
import { Hero } from "@/components/hero"
import { FeatureCards } from "@/components/feature-cards"
import { FeaturedCourses } from "@/components/featured-courses"
import { AuthRedirectOnHome } from "@/components/auth-redirect"

export default function HomePage() {
  return (
    <main className="min-h-dvh">
      <AuthRedirectOnHome />
      <Hero />
      <section className="px-4 py-10 md:py-16 mx-auto max-w-6xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-balance mb-6">Why learn with us</h2>
        <FeatureCards />
        <div className="mt-10 flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-primary-foreground font-medium hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Go to your learning dashboard"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/catalog"
            className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-foreground font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Browse all courses"
          >
            Browse Catalog
          </Link>
        </div>
      </section>
      <FeaturedCourses />
    </main>
  )
}
