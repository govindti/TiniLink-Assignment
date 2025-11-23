import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { generateShortCode, isValidShortCode, isValidUrl } from "@/lib/utils"

export async function GET() {
  const links = await db.getAllLinks()
  return NextResponse.json(links)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { url, shortCode } = body

    if (!url || !isValidUrl(url)) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 })
    }

    let finalCode = shortCode

    if (shortCode) {
      if (!isValidShortCode(shortCode)) {
        return NextResponse.json({ error: "Invalid short code. Must be 6-8 alphanumeric characters." }, { status: 400 })
      }

      if (await db.getLink(shortCode)) {
        return NextResponse.json({ error: "Short code already exists" }, { status: 409 })
      }
    } else {
      // Generate a unique code
      let attempts = 0
      do {
        finalCode = generateShortCode()
        attempts++
      } while ((await db.getLink(finalCode)) && attempts < 10)

      if (await db.getLink(finalCode)) {
        return NextResponse.json({ error: "Failed to generate unique code. Please try again." }, { status: 500 })
      }
    }

    const newLink = {
      shortCode: finalCode,
      originalUrl: url,
      totalClicks: 0,
      createdAt: new Date().toISOString(),
    }

    await db.addLink(newLink)

    return NextResponse.json(newLink, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
