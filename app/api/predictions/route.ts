import { NextResponse } from "next/server"

export async function GET() {
  const riskLevels = ["Low", "Medium", "High"] as const
  const diseaseRisk = riskLevels[Math.floor(Math.random() * riskLevels.length)]
  const infectionTrend = Array.from({ length: 12 }).map((_, i) => ({
    date: new Date(Date.now() - (11 - i) * 3600_000).toLocaleTimeString([], { hour: "2-digit" }),
    riskIndex: Math.round((diseaseRisk === "High" ? 70 : diseaseRisk === "Medium" ? 40 : 20) + Math.random() * 25),
  }))
  const recommendations: string[] = [
    "Monitor humidity and temperature closely in Lettuce Field B.",
    "Schedule pesticide spray for Herb Garden D within 6 hours.",
    "Irrigate Tomato Field A in the next 2 hours to maintain moisture above 45%.",
  ]

  return NextResponse.json({ diseaseRisk, infectionTrend, recommendations })
}
