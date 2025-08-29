import { NextResponse } from "next/server"

export async function GET() {
  const totalFields = 4
  const alertsCount = Math.floor(Math.random() * 4)
  const avgSoilMoisture = Number((40 + Math.random() * 20).toFixed(1))
  const avgTemperature = Number((20 + Math.random() * 10).toFixed(1))
  return NextResponse.json({ totalFields, alertsCount, avgSoilMoisture, avgTemperature })
}
