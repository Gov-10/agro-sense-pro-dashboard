import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  // could read ?field= query
  return NextResponse.json({ ok: true })
}
