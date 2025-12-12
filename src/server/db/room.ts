import { db } from './client'

// Crear room
export async function createRoom(data: {
  name: string
  description?: string
  sceneId?: string
}) {
  const result = await db.query(
    `INSERT INTO room (name, description, "sceneId")
     VALUES ($1, $2, $3)
     RETURNING *`,
    [data.name, data.description || null, data.sceneId || null],
  )
  return result.rows[0]
}

// Obtener todas las rooms
export async function findAllRooms() {
  const result = await db.query(`SELECT * FROM room ORDER BY "createdAt" DESC`)
  return result.rows
}

// Obtener todas las rooms de un usuario
export async function findRoomsByUserId(userId: string) {
  const result = await db.query(
    `SELECT r.*
     FROM room r
     JOIN room_member rm ON r.id = rm."roomId"
     WHERE rm."userId" = $1
     ORDER BY r."createdAt" DESC`,
    [userId],
  )
  return result.rows
}

// Obtener una room por id
export async function findRoomById(id: string) {
  const result = await db.query(`SELECT * FROM room WHERE id = $1`, [id])
  return result.rows[0]
}

// Actualizar room
export async function updateRoom(
  id: string,
  data: { name?: string; description?: string; sceneId?: string },
) {
  const fields: string[] = []
  const values: any[] = []
  let index = 1

  for (const key in data) {
    if ((data as any)[key] !== undefined) {
      fields.push(`"${key}" = $${index}`)
      values.push((data as any)[key])
      index++
    }
  }

  if (fields.length === 0) return findRoomById(id) // nada que actualizar

  values.push(id)
  const result = await db.query(
    `UPDATE room SET ${fields.join(', ')} WHERE id = $${index} RETURNING *`,
    values,
  )
  return result.rows[0]
}
