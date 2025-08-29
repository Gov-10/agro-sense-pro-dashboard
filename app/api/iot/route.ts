import { NextResponse } from "next/server"

export async function GET() {
  const watering = Math.random() > 0.6
  const nextWater = new Date(Date.now() + (watering ? 90 : 30) * 60_000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
  const waterUsagePercent = Math.round(20 + Math.random() * 70)
  const pesticideLevelPercent = Math.round(30 + Math.random() * 60)
  return NextResponse.json({
    irrigationStatus: watering ? "Watering" : "Idle",
    nextWatering: nextWater,
    waterUsagePercent,
    pesticideLevelPercent,
  })
}
