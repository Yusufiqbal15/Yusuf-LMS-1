export async function GET() {
  const quotes = [
    { text: "Small steps every day lead to big results.", author: "Unknown" },
    { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
    { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
    { text: "Alone we can do so little; together we can do so much.", author: "Helen Keller" },
  ]
  return Response.json(quotes)
}
