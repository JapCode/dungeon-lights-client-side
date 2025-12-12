import DashboardPage from '@/components/Dashboard'
import { getUserRooms } from '@/server/room.server'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/dashboard')({
  ssr: true,
  beforeLoad: async () => {
    const roomList = await getUserRooms()

    return { roomList }
  },
  component: DashboardPage,
})
