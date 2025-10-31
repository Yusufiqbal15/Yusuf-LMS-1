import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Course } from "@/lib/mock-data"

const courseImages = [
  "/data science.jpeg",
  "/machine learning.jpeg",
  "/system design.jpeg",
  "/web designing.jpeg",
  "/web desiging .jpeg",
  "/placeholder.jpg",
]

function pickImageForCourse(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  }
  const idx = hash % courseImages.length
  return courseImages[idx]
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="bg-card h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-pretty">{course.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <img
          src={pickImageForCourse(course.id)}
          alt={`Cover image for ${course.title}`}
          loading="lazy"
          className="w-full h-40 object-cover rounded-md mb-3 transition-transform duration-300 will-change-transform group-hover:scale-[1.02]"
        />
        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground capitalize">{course.level}</span>
          <span aria-label={`Rating ${course.rating} out of 5`} className="font-medium">
            {course.rating.toFixed(1)}★
          </span>
        </div>
        <p className="mt-2">
          {course.duration} • {course.lessons} lessons
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {course.tags.slice(0, 3).map((t) => (
            <Badge key={t} variant="secondary" className="capitalize">
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <Link
          href="#"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-primary-foreground font-medium hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Open course ${course.title}`}
        >
          View Course
        </Link>
      </CardFooter>
    </Card>
  )
}
