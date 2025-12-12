import NewRoomPage from '@/components/Room/new-room-page'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/room/new')({
  component: NewRoomPage,
})
