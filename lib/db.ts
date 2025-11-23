import { neon } from "@neondatabase/serverless"

export interface Link {
  shortCode: string
  originalUrl: string
  totalClicks: number
  lastClicked?: string // ISO string
  createdAt: string // ISO string
}

const getSql = () => {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined")
  }
  return neon(process.env.DATABASE_URL)
}

function mapRowToLink(row: any): Link {
  return {
    shortCode: row.short_code,
    originalUrl: row.original_url,
    totalClicks: row.total_clicks,
    lastClicked: row.last_clicked ? new Date(row.last_clicked).toISOString() : undefined,
    createdAt: new Date(row.created_at).toISOString(),
  }
}

export const db = {
  async addLink(link: Link): Promise<boolean> {
    const sql = getSql()
    try {
      await sql`
        INSERT INTO links (short_code, original_url, total_clicks, created_at)
        VALUES (${link.shortCode}, ${link.originalUrl}, ${link.totalClicks}, ${link.createdAt})
      `
      return true
    } catch (error) {
      // Check for unique constraint violation
      return false
    }
  },

  async getLink(shortCode: string): Promise<Link | undefined> {
    const sql = getSql()
    const rows = await sql`SELECT * FROM links WHERE short_code = ${shortCode}`
    if (rows.length === 0) return undefined
    return mapRowToLink(rows[0])
  },

  async getAllLinks(): Promise<Link[]> {
    const sql = getSql()
    const rows = await sql`SELECT * FROM links ORDER BY created_at DESC`
    return rows.map(mapRowToLink)
  },

  async deleteLink(shortCode: string): Promise<boolean> {
    const sql = getSql()
    const result = await sql`DELETE FROM links WHERE short_code = ${shortCode} RETURNING short_code`
    return result.length > 0
  },

  async incrementClicks(shortCode: string): Promise<void> {
    const sql = getSql()
    await sql`
      UPDATE links 
      SET total_clicks = total_clicks + 1, 
          last_clicked = NOW() 
      WHERE short_code = ${shortCode}
    `
  },
}
