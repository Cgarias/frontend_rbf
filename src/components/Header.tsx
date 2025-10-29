import React from 'react'
import Link from 'next/link'


export default function Header() {
    return (
        <header className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-2xl font-semibold">RBF Trainer</h1>
                <p className="text-sm text-gray-500">Frontend en Next.js - Tema claro</p>
            </div>
            <nav className="flex items-center gap-4">
                <a href="#upload" className="text-sm text-gray-600 hover:text-slate-900">Subir / Entrenar</a>
                <a href="#results" className="text-sm text-gray-600 hover:text-slate-900">Resultados</a>
                <a href="#predict" className="text-sm text-gray-600 hover:text-slate-900">Predecir</a>
            </nav>
        </header>
    )
}