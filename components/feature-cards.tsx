import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export function FeatureCards() {
  const items = [
    {
      title: "Adaptive Recommendations",
      desc: "Recommendations update in real-time based on your interests and level.",
      iconAlt: "Target icon",
    },
    {
      title: "Progress Tracking",
      desc: "Stay motivated with clear milestones and suggested next steps.",
      iconAlt: "Chart icon",
    },
    {
      title: "Rich Catalog",
      desc: "High-quality courses across AI, Web, Data, Design, and more.",
      iconAlt: "Library icon",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <Card key={it.title} className="bg-card">
          <CardHeader>
            <div className="w-10 h-10 rounded-md bg-secondary text-secondary-foreground grid place-items-center">
              {/* Decorative placeholder icon */}
              <img src="/simple-icon.png" alt="" className="w-5 h-5" />
            </div>
            <CardTitle className="mt-3">{it.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{it.desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
