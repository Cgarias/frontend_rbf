'use client'

// 1. Importa tu AuthProvider
import { AuthProvider } from '../context/AuthContext'
import { ReactNode } from 'react'

// 2. Crea el componente Providers
export function Providers({ children }: { children: ReactNode }) {
  // Si tuvieras más providers (como React-Query, etc.), irían aquí
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  )
}