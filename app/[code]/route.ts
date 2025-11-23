import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const link = await db.getLink(code)

  if (!link) {
    return NextResponse.json({ error: "Link not found" }, { status: 404 })
  }

  // Increment click count
  await db.incrementClicks(code)

  // Perform redirect
  return NextResponse.redirect(link.originalUrl)
}
