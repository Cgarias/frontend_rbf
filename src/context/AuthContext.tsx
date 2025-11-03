'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { loginUser, registerUser, logoutUser } from '../services/api'

// Define la forma del contexto
interface AuthContextType {
  token: string | null
  login: (credentials: any) => Promise<void>
  register: (userData: any) => Promise<void>
  logout: () => void
  loading: boolean
}

// Crea el contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Crea el "Proveedor" que envolverá tu aplicación
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Al cargar la app, comprueba si hay un token en localStorage
    const storedToken = localStorage.getItem('access_token')
    if (storedToken) {
      setToken(storedToken)
    }
    setLoading(false)
  }, [])

  const handleLogin = async (credentials: any) => {
    try {
      const data = await loginUser(credentials)
      setToken(data.access)
      router.push('/') // Redirige a la página principal
    } catch (error) {
      console.error('Error de login:', error)
      throw error // Lanza el error para que el formulario lo muestre
    }
  }

  const handleRegister = async (userData: any) => {
    try {
      await registerUser(userData)
      // Redirige al login después de registrarse
      router.push('/login')
    } catch (error) {
      console.error('Error de registro:', error)
      throw error
    }
  }

  const handleLogout = () => {
    logoutUser()
    setToken(null)
    router.push('/login') // Envía al usuario al login
  }

  return (
    <AuthContext.Provider value={{ token, loading, login: handleLogin, register: handleRegister, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Crea un "hook" personalizado para usar el contexto fácilmente
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return context
}
