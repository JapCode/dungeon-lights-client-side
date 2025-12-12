import { createRoomFn } from '@/server/room.server'
import { toast } from 'sonner'
import { useMutation } from './useMutation'

export function useRoomCreation() {
  return useMutation({
    fn: async (data: { name: string; description: string }) => {
      const result = await createRoomFn({
        data,
      })
      if (result.error) {
        toast.error(result.error.message || 'Error al iniciar sesión')
        console.error('Login error:', result.error)
        throw new Error(result.error.message || 'Error al iniciar sesión')
      }
      return result.data
    },
    // onSuccess: () => {
    //   toast.success('¡Bienvenido de vuelta!')
    //   Navigate({ to: '/dashboard' })
    // },
  })
}
