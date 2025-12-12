import { db } from './client'

export async function createScene(data: {
  name: string
  music_url?: string
  pattern?: any
  duration?: number
  roomId?: string
}) {
  const result = await db.query(
    `INSERT INTO scene (name, music_url, pattern, duration, "roomId")
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [
      data.name,
      data.music_url || null,
      data.pattern || null,
      data.duration || null,
      data.roomId || null,
    ],
  )
  return result.rows[0]
}

export async function findScenesByRoom(roomId: string) {
  const result = await db.query(`SELECT * FROM scene WHERE "roomId" = $1`, [
    roomId,
  ])
  return result.rows
}
