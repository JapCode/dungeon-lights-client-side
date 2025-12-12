import { db } from './client'

export async function findAllUsers() {
  const result = await db.query(
    `SELECT id, email, name, "emailVerified", createdAt, updatedAt, image
     FROM "user"
     ORDER BY "createdAt" DESC`,
  )
  return result.rows
}

export async function findUserByEmail(email: string) {
  const result = await db.query(
    `SELECT * FROM "user" WHERE email = $1 LIMIT 1`,
    [email],
  )
  return result.rows[0]
}

export async function createUser(data: {
  email: string
  name?: string
  image?: string
}) {
  const result = await db.query(
    `INSERT INTO "user" (email, name, image)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [data.email, data.name || null, data.image || null],
  )
  return result.rows[0]
}
