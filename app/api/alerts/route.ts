import { NextResponse } from "next/server"

export async function GET() {
  const pool = [
    {
      id: "a1",
      message: "Herb Garden D requires immediate attention",
      severity: "critical" as const,
      field: "Herb Garden D",
    },
    {
      id: "a2",
      message: "Low moisture detected in Lettuce Field B",
      severity: "warning" as const,
      field: "Lettuce Field B",
    },
    { id: "a3", message: "Pesticide tank below 35%", severity: "warning" as const },
    {
      id: "a4",
      message: "High disease risk approaching in Tomato Field A",
      severity: "critical" as const,
      field: "Tomato Field A",
    },
  ]
  // Randomly pick 2-4 alerts
  const count = 2 + Math.floor(Math.random() * 3)
  const shuffled = pool.sort(() => 0.5 - Math.random()).slice(0, count)
  const alerts = shuffled.map((a) => ({
    ...a,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  }))
  return NextResponse.json({ alerts })
}
