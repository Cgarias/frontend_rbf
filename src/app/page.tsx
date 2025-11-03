'use client'
import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import UploadCard from '../components/UploadCard'
import ResultsCard from '../components/ResultsCard'
import PredictCard from '../components/PredictCard'
import TrainingDataCard from '../components/TrainingDataCards'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'

export default function Page() {
  const [results, setResults] = useState<any>(null) 
  const [trainData, setTrainData] = useState<any[] | undefined>() 
  const [datasetInfo, setDatasetInfo] = useState<any>(null) 
  const [modelId, setModelId] = useState<number | null>(null) 

  // --- 1. Hook de autenticación y router ---
  const { token, loading, logout } = useAuth()
  const router = useRouter()

  // --- 2. Efecto de protección ---
  useEffect(() => {
    if (!loading && !token) {
      // Si no está cargando y NO hay token, expulsa al login
      router.push('/login')
    }
  }, [token, loading, router])

  // 🧮 Mapeo de datos del backend a objetos legibles
  const mapTrainData = (info: any) => {
    if (!info?.train_data) return undefined
    const { columns, values } = info.train_data
    return values.map((row: any[]) =>
      Object.fromEntries(columns.map((col: string, i: number) => [col, row[i]]))
    )
  }
// --- 3. Renderizado condicional ---
  // Muestra un 'Cargando...' mientras verifica el token
  if (loading || !token) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl">
        Cargando...
      </div>
    )
  }

// --- 4. Renderizado normal (si el usuario está logueado) ---
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      
      {/* ❗ Debes modificar tu Header para añadir el botón de logout */}
      <Header onLogout={logout} />

      {/* 🧩 Sección superior: Upload + Tabla */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-10 py-8 max-w-7xl mx-auto items-stretch">
        <div className="flex flex-col">
          <UploadCard
            onAnalyzed={(info) => {
              console.log('🔍 Dataset analizado:', info)
              setDatasetInfo(info)
              const mapped = mapTrainData(info)
              if (mapped) setTrainData(mapped)
              setResults(null)
              setModelId(null)
            }}
            onTrained={(res) => {
              console.log('💾 Modelo entrenado:', res)
              setResults(res.results) 
              setModelId(res.model_id)
            }}
          />
        </div>

        <div className="flex flex-col">
          <TrainingDataCard trainData={trainData} />
        </div>
      </section>

      {/* 🔽 Sección inferior: resultados y predicciones */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 space-y-6 pb-12">
        {results ? (
          <ResultsCard results={results} />
        ) : (
          <div className="text-gray-500 dark:text-gray-400 text-center p-6 bg-white/60 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-800">
            No hay resultados aún. Analiza y entrena un modelo para ver las gráficas.
          </div>
        )}
        <PredictCard modelId={modelId} />
      </section>

      {/* ⚙️ Footer */}
      <footer className="text-sm text-gray-500 dark:text-gray-400 text-center py-8 border-t border-gray-200 dark:border-gray-800">
        Hecho con cariño 💧 — Proyecto Agricultura Inteligente
      </footer>
    </div>
  )
}
