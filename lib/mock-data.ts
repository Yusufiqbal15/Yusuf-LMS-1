export type Course = {
  id: string
  title: string
  level: "beginner" | "intermediate" | "advanced"
  rating: number
  duration: string
  lessons: number
  tags: string[]
}

export const TOPICS = ["ai", "web development", "data science", "design", "productivity", "marketing"] as const
export const LEVELS = ["beginner", "intermediate", "advanced"] as const

export const courses: Course[] = [
  {
    id: "c1",
    title: "Getting Started with AI",
    level: "beginner",
    rating: 4.8,
    duration: "3h 10m",
    lessons: 18,
    tags: ["ai", "machine learning", "productivity"],
  },
  {
    id: "c2",
    title: "Modern Web Development Fundamentals",
    level: "beginner",
    rating: 4.6,
    duration: "4h 05m",
    lessons: 22,
    tags: ["web development", "frontend", "javascript"],
  },
  {
    id: "c3",
    title: "Data Science with Python",
    level: "intermediate",
    rating: 4.7,
    duration: "5h 40m",
    lessons: 27,
    tags: ["data science", "python", "ai"],
  },
  {
    id: "c4",
    title: "Responsive Design Systems",
    level: "intermediate",
    rating: 4.5,
    duration: "2h 55m",
    lessons: 15,
    tags: ["design", "web development", "ux"],
  },
  {
    id: "c5",
    title: "Advanced Machine Learning",
    level: "advanced",
    rating: 4.9,
    duration: "6h 20m",
    lessons: 30,
    tags: ["ai", "machine learning", "data science"],
  },
  {
    id: "c6",
    title: "Effective Digital Marketing",
    level: "beginner",
    rating: 4.4,
    duration: "3h 30m",
    lessons: 16,
    tags: ["marketing", "productivity"],
  },
  {
    id: "c7",
    title: "TypeScript for Large Apps",
    level: "intermediate",
    rating: 4.7,
    duration: "3h 45m",
    lessons: 20,
    tags: ["web development", "typescript", "frontend"],
  },
  {
    id: "c8",
    title: "UX Research Essentials",
    level: "beginner",
    rating: 4.5,
    duration: "2h 20m",
    lessons: 12,
    tags: ["design", "ux"],
  },
  {
    id: "c9",
    title: "Data Visualization Best Practices",
    level: "intermediate",
    rating: 4.6,
    duration: "3h 00m",
    lessons: 14,
    tags: ["data science", "visualization", "design"],
  },
  {
    id: "c10",
    title: "Production-Ready React Patterns",
    level: "advanced",
    rating: 4.8,
    duration: "5h 05m",
    lessons: 26,
    tags: ["web development", "react", "frontend"],
  },
  {
    id: "c11",
    title: "Prompt Engineering for Builders",
    level: "intermediate",
    rating: 4.6,
    duration: "2h 40m",
    lessons: 13,
    tags: ["ai", "productivity"],
  },
  {
    id: "c12",
    title: "Growth Marketing Tactics",
    level: "advanced",
    rating: 4.3,
    duration: "3h 55m",
    lessons: 19,
    tags: ["marketing"],
  },
]
