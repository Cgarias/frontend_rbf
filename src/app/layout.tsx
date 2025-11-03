import './globals.css'
import { ReactNode } from 'react'
// 1. Importa 'Providers' en lugar de 'AuthProvider'
import { Providers } from './providers'

export const metadata = {
  title: 'RBF Trainer - Frontend',
  description: 'Interfaz para entrenar y probar modelos RBF',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 dark:bg-gray-950 antialiased">
        
        {/* 2. Envuelve todo con <Providers> */}
        <Providers>
          <div className="min-h-screen px-4 sm:px-6 md:px-10">
            <main className="w-full max-w-[1600px] mx-auto">{children}</main>
          </div>
        </Providers>
        
        <script async defer src="https://apis.google.com/js/api.js"></script>
      </body>
    </html>
  )
}