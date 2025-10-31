import Link from "next/link"
import { courses } from "@/lib/mock-data"
import { CourseCard } from "@/components/course-card"

export function FeaturedCourses() {
  return (
    <section className="px-4 py-10 md:py-14 mx-auto max-w-6xl">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl md:text-3xl font-semibold">Featured Courses</h2>
        <Link href="/catalog" className="text-sm text-sky-700 hover:underline">View all</Link>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.slice(0, 6).map((course, idx) => (
          <div
            key={course.id}
            className="[&>*]:transition-all [&>*]:duration-300 hover:[&>*]:-translate-y-1 hover:[&>*]:shadow-md animate-in fade-in slide-in-from-bottom-2"
            style={{ animationDelay: `${idx * 70}ms` }}
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>
    </section>
  )
}


