import './globals.css'
import { ReactNode } from 'react'


export const metadata = {
    title: 'RBF Trainer - Frontend',
    description: 'Interfaz para entrenar y probar modelos RBF con backend Django',
}


export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="es">
            <body>
                <div className="min-h-screen">
                    <main className="container container-max mx-auto px-4 py-8">{children}</main>
                </div>
            </body>
        </html>
    )
}