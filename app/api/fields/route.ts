import { NextResponse } from "next/server"

const fields = [
  { id: "tomato-a", name: "Tomato Field A", plantCount: 1200, healthStatus: "Healthy" },
  { id: "lettuce-b", name: "Lettuce Field B", plantCount: 850, healthStatus: "Warning" },
  { id: "herb-d", name: "Herb Garden D", plantCount: 420, healthStatus: "Critical" },
  { id: "wheat-c", name: "Wheat Plot C", plantCount: 3000, healthStatus: "Healthy" },
] as const

export async function GET() {
  return NextResponse.json({ fields })
}
