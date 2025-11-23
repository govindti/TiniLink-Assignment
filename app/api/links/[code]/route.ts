import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const link = await db.getLink(code)

  if (!link) {
    return NextResponse.json({ error: "Link not found" }, { status: 404 })
  }

  return NextResponse.json(link)
}

export async function DELETE(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const deleted = await db.deleteLink(code)

  if (!deleted) {
    return NextResponse.json({ error: "Link not found" }, { status: 404 })
  }

  return new NextResponse(null, { status: 204 })
}
