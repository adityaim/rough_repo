import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  name: string
  email: string
  username: string
  avatar?: string
  location?: {
    lat: number
    lng: number
    city: string
    state: string
  }
  badges: string[]
  isVerified: boolean
  createdAt: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  token: string | null
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  register: (userData: Partial<User> & { email: string; password: string }) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
  updateLocation: (location: User['location']) => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      token: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        
        try {
          // TODO: Replace with actual API call
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
          })
          
          if (!response.ok) {
            throw new Error('Login failed')
          }
          
          const data = await response.json()
          
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (userData) => {
        set({ isLoading: true })
        
        try {
          // TODO: Replace with actual API call
          const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
          })
          
          if (!response.ok) {
            throw new Error('Registration failed')
          }
          
          const data = await response.json()
          
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        })
      },

      checkAuth: async () => {
        const { token } = get()
        
        if (!token) {
          set({ isAuthenticated: false })
          return
        }
        
        try {
          // TODO: Replace with actual API call
          const response = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          })
          
          if (!response.ok) {
            throw new Error('Token invalid')
          }
          
          const user = await response.json()
          set({ user, isAuthenticated: true })
        } catch (error) {
          set({
            user: null,
            token: null,
            isAuthenticated: false
          })
        }
      },

      updateProfile: async (updates) => {
        const { token, user } = get()
        
        if (!token || !user) return
        
        try {
          // TODO: Replace with actual API call
          const response = await fetch('/api/users/profile', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(updates)
          })
          
          if (!response.ok) {
            throw new Error('Profile update failed')
          }
          
          const updatedUser = await response.json()
          set({ user: updatedUser })
        } catch (error) {
          throw error
        }
      },

      updateLocation: async (location) => {
        const { updateProfile } = get()
        await updateProfile({ location })
      }
    }),
    {
      name: 'eventhive-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)