import { useState, computed } from '#imports'

export interface User {
  id: number
  email: string
  name?: string | null
}

export const useAuth = () => {
  const user = useState<User | null>('auth-user', () => null)
  const loading = useState<boolean>('auth-loading', () => false)

  const fetchUser = async () => {
    loading.value = true
    try {
      const data = await $fetch<{ user: User | null }>('/api/auth/me')
      user.value = data.user
    } catch {
      user.value = null
    } finally {
      loading.value = false
    }
  }

  const login = async (email: string, password: string) => {
    loading.value = true
    try {
      const data = await $fetch<{ user: User }>('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      user.value = data.user
      return { success: true }
    } catch (error: unknown) {
      const err = error as { data?: { statusMessage?: string } }
      return {
        success: false,
        error: err.data?.statusMessage || 'Failed to login',
      }
    } finally {
      loading.value = false
    }
  }

  const register = async (email: string, password: string, name?: string) => {
    loading.value = true
    try {
      const data = await $fetch<{ user: User }>('/api/auth/register', {
        method: 'POST',
        body: { email, password, name },
      })
      user.value = data.user
      return { success: true }
    } catch (error: unknown) {
      const err = error as { data?: { statusMessage?: string } }
      return {
        success: false,
        error: err.data?.statusMessage || 'Failed to register',
      }
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    loading.value = true
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
      user.value = null
      navigateTo('/login')
    } catch {
      console.error('Logout failed')
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    loading,
    fetchUser,
    login,
    register,
    logout,
    isAuthenticated: computed(() => !!user.value),
  }
}
