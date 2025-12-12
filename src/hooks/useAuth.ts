import { authClient } from '@/lib/auth-client'
import { useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useMutation } from './useMutation'

export function useSession() {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authClient.getSession().then((result) => {
      setSession(result.data)
      setLoading(false)
    })
  }, [])

  return { session, loading }
}

export function useLogin() {
  const navigate = useNavigate()

  return useMutation({
    fn: async (data: { email: string; password: string }) => {
      const result = await authClient.signIn.email(data)
      if (result.error) {
        toast.error(result.error.message || 'Error al iniciar sesión')
        console.error('Login error:', result.error)
        throw new Error(result.error.message || 'Error al iniciar sesión')
      }
      return result.data
    },
    onSuccess: () => {
      toast.success('¡Bienvenido de vuelta!')
      navigate({ to: '/dashboard' })
    },
  })
}

export function useRegister() {
  const navigate = useNavigate()

  return useMutation({
    fn: async (data: { name: string; email: string; password: string }) => {
      const result = await authClient.signUp.email(data)
      if (result.error) {
        toast.error(result.error.message || 'Error al registrarse')
        throw new Error(result.error.message || 'Error al registrarse')
      }
      return result.data
    },
    onSuccess: () => {
      toast.success('¡Registro exitoso!')
      navigate({ to: '/dashboard' })
    },
  })
}

export function useLogout() {
  return useMutation({
    fn: async () => {
      await authClient.signOut()
    },
    onSuccess: () => {
      toast.success('¡Sesión cerrada!')
      window.location.href = '/login'
    },
  })
}
