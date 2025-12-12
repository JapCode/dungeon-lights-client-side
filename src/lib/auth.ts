// import { betterAuth } from 'better-auth'
// import { tanstackStartCookies } from 'better-auth/tanstack-start'
// import { Pool } from "pg";

// export const auth = betterAuth({
//       database: new Pool({
//         // connection options
//     }),
//   plugins: [tanstackStartCookies()], // make sure this is the last plugin in the array
// })

import { betterAuth } from 'better-auth'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
})

export const auth = betterAuth({
  database: pool, // ✅ Esta configuración funciona
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: ['http://localhost:3000'],
})
