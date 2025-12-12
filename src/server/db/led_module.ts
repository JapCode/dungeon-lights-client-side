import { db } from './client'

export async function createLedModule(data: {
  roomId: string
  name: string
  apiKey: string
}) {
  const result = await db.query(
    `INSERT INTO led_module ("roomId", name, "apiKey")
     VALUES ($1,$2,$3)
     RETURNING *`,
    [data.roomId, data.name, data.apiKey],
  )
  return result.rows[0]
}

export async function findLedModulesByRoom(roomId: string) {
  const result = await db.query(
    `SELECT * FROM led_module WHERE "roomId" = $1`,
    [roomId],
  )
  return result.rows
}
