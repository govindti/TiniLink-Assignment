import { neon } from "@neondatabase/serverless"

const getSql = () => {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined")
  }
  return neon(process.env.DATABASE_URL)
}

async function main() {
  console.log("Setting up database...")
  const sql = getSql()
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS links (
        short_code TEXT PRIMARY KEY,
        original_url TEXT NOT NULL,
        total_clicks INTEGER DEFAULT 0,
        last_clicked TIMESTAMP WITH TIME ZONE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `
    console.log("Table 'links' created successfully.")
  } catch (error) {
    console.error("Error setting up database:", error)
  }
}

main()
