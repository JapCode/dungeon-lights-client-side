import { db } from './client'

export async function addMember(
  roomId: string,
  userId: string,
  role: 'member' | 'host' = 'member',
) {
  const result = await db.query(
    `INSERT INTO room_member ("roomId", "userId", role)
     VALUES ($1, $2, $3)
     ON CONFLICT ("roomId", "userId") DO NOTHING
     RETURNING *`,
    [roomId, userId, role],
  )
  return result.rows[0]
}

export async function getMembers(roomId: string) {
  const result = await db.query(
    `SELECT u.*, rm.role
     FROM room_member rm
     JOIN "user" u ON rm."userId" = u.id
     WHERE rm."roomId" = $1`,
    [roomId],
  )
  return result.rows
}

export async function removeMember(roomId: string, userId: string) {
  await db.query(
    `DELETE FROM room_member
     WHERE "roomId" = $1 AND "userId" = $2`,
    [roomId, userId],
  )
}
