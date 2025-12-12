import RoomForm from './room-form'

export default function NewRoomPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <RoomForm type="create" />
      </div>
    </div>
  )
}
