import { type NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const id = params.id
  const nameMap: Record<string, string> = {
    "tomato-a": "Tomato Field A",
    "lettuce-b": "Lettuce Field B",
    "herb-d": "Herb Garden D",
    "wheat-c": "Wheat Plot C",
  }
  const plantMap: Record<string, number> = {
    "tomato-a": 1200,
    "lettuce-b": 850,
    "herb-d": 420,
    "wheat-c": 3000,
  }
  const healthMap: Record<string, "Healthy" | "Warning" | "Critical"> = {
    "tomato-a": "Healthy",
    "lettuce-b": "Warning",
    "herb-d": "Critical",
    "wheat-c": "Healthy",
  }

  const now = Date.now()
  const sensorHistory = Array.from({ length: 16 }).map((_, i) => {
    const t = new Date(now - (15 - i) * 60_000)
    return {
      time: t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      moisture: Math.round(35 + Math.random() * 30),
      temperature: Number((18 + Math.random() * 12).toFixed(1)),
      light: Math.round(200 + Math.random() * 1800),
      ph: Number((6 + Math.random() * 1.5).toFixed(2)),
    }
  })

  return NextResponse.json({
    id,
    name: nameMap[id] ?? id,
    plantCount: plantMap[id] ?? 0,
    healthStatus: healthMap[id] ?? "Healthy",
    sensorHistory,
  })
}
