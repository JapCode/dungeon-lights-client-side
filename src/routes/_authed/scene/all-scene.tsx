import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/scene/all-scene')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authed/scene/all-scene"!</div>
}
