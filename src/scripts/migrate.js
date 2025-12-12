import 'dotenv/config'
import { readFile, readdir } from 'fs/promises'
import pg from 'pg'

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
})

async function run() {
  await client.connect()

  const files = (await readdir('migrations'))
    .filter((f) => f.endsWith('.sql'))
    .sort()

  for (const file of files) {
    console.log(`Running migration: ${file}`)
    const sql = await readFile(`migrations/${file}`, 'utf8')

    try {
      await client.query(sql)
      console.log(`✔ Done: ${file}`)
    } catch (err) {
      console.error(`❌ Error in ${file}`, err)
      process.exit(1)
    }
  }

  await client.end()
}

run()
