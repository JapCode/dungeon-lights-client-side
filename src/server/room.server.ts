import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { getSessionFn } from './auth.server'
import { createRoom, findRoomsByUserId } from './db/room'

// class RoomService {
//   async create(
//     name: string,
//     userId: string, // <-- agregamos userId del creador
//     description: string,
//     sceneId?: string,
//   ): Promise<string> {
//     const newRoom = await createRoom({ name, description, sceneId })

//     // Agregar creador como host
//     await addMember(newRoom.id, userId, 'host')
//     return `Room created with ID: ${newRoom.id}`
//   }

//   async list(): Promise<Room[]> {
//     const rooms = await findAllRooms()
//     return rooms
//   }

//   async userList(userId: string): Promise<Room[]> {
//     const rooms = await findRoomsByUserId(userId)
//     return rooms
//   }

//   async getRoomDetails(id: string): Promise<Room | null> {
//     const room = await findRoomById(id)
//     return room || null
//   }
// }

export const getUserRooms = createServerFn().handler(async () => {
  const session = await getSessionFn()

  if (!session?.user) {
    return []
  }

  const userId = session.user.id
  const rooms = await findRoomsByUserId(userId)
  return rooms
})

const CreateRoomSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  sceneId: z.string().optional(),
})

export const createRoomFn = createServerFn({ method: 'POST' })
  .inputValidator(CreateRoomSchema)
  .handler(async ({ data }) => {
    const session = await getSessionFn()

    if (!session?.user) {
      throw new Error('Unauthorized')
    }

    const newRoom = await createRoom({
      name: data.name,
      description: data.description ?? '',
      sceneId: data.sceneId,
    })

    return newRoom.id
  })
