import { cn } from '@/lib/utils'
import { Route } from '@/routes/_authed/dashboard'
import { Link } from '@tanstack/react-router'
import { Button, buttonVariants } from '../ui/button'

function DashboardPage() {
  const { roomList } = Route.useRouteContext()

  return (
    <div className="w-full h-full flex justify-center items-center p-4">
      {roomList.length > 0 ? (
        <div className="flex flex-col">
          <h1 className="mb-4 text-2xl font-bold">Your Rooms</h1>
          <ul className="space-y-2">
            {roomList.map((room) => (
              <li key={room.id} className="p-4 border rounded shadow">
                <h2 className="text-xl font-semibold">{room.name}</h2>
                <p className="text-gray-600">{room.description}</p>
                <Button>Select Room</Button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center">
          <h1>In this moment don't exist a room create one</h1>
          <Link
            to="/room/new"
            className={cn(
              buttonVariants({ variant: 'default', size: 'lg' }),
              'mt-4',
            )}
          >
            Create Room
          </Link>
        </div>
      )}
    </div>
  )
}

export default DashboardPage
