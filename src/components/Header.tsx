'use client' 

import React from 'react'
import Link from 'next/link'

// 1. Define las props para que acepte la función onLogout
interface HeaderProps {
  onLogout: () => void
}

export default function Header({ onLogout }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          RBF Trainer
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Frontend en Next.js — Proyecto Profesional
        </p>
      </div>
      <nav className="flex items-center gap-6">
        {/* Links de navegación */}
        <a
          href="#upload"
          className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
        >
          Entrenar
        </a>
        <a
          href="#results"
          className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
        >
          Resultados
        </a>
        <a
          href="#predict"
          className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
        >
          Predecir
        </a>
        
        {/* --- 2. BOTÓN DE LOGOUT AÑADIDO --- */}
        <button
          onClick={onLogout}
          className="text-sm font-medium text-red-600 dark:text-red-500 hover:text-red-800 dark:hover:text-red-400 px-3 py-2 rounded-lg bg-red-100 dark:bg-red-900/30"
        >
          Cerrar Sesión
        </button>
      </nav>
    </header>
  )
}