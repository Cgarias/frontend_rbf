'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import useGoogleDrivePicker from '../hooks/useDrivePicker'
import { analyzeDataset, trainRBF } from '../services/api'

export default function UploadCard({
  onTrained,
  onAnalyzed,
}: {
  onTrained: (res: any) => void
  onAnalyzed?: (info: any) => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [datasetInfo, setDatasetInfo] = useState<any>(null)
  const [numCenters, setNumCenters] = useState(3)
  const [optimalError, setOptimalError] = useState(0.1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!
  const DEVELOPER_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_KEY!
  const { openPicker, selectedFile } = useGoogleDrivePicker(CLIENT_ID, DEVELOPER_KEY)

  const handleAnalyze = async () => {
    if (!file && !selectedFile) {
      setError('Selecciona o importa un archivo primero')
      return
    }

    setLoading(true)
    setError(null)
    setDatasetInfo(null) // Resetea la info

    try {
      // Usa el servicio 'analyzeDataset' actualizado
      const info = await analyzeDataset(
        file,
        selectedFile?.url || null // Pasa la URL de Drive si existe
      )
      
      setDatasetInfo(info) // Guarda la info (que incluye dataset_id)
      onAnalyzed?.(info)
    } catch (err: any) {
      setError(err?.message || 'Error al analizar el dataset.')
    } finally {
      setLoading(false)
    }
  }

  const handleTrain = async () => {
    // 1. Comprueba que tengamos la info y el ID del dataset
    if (!datasetInfo || !datasetInfo.dataset_id) {
      setError('Primero analiza un dataset antes de entrenar.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // 2. Llama a trainRBF con los 3 ARGUMENTOS
      const res = await trainRBF(
        datasetInfo.dataset_id, // 👈 1. El ID del dataset
        numCenters,             // 👈 2. Los centros
        optimalError            // 👈 3. El error
      )

      onTrained(res) // 'res' es { model_id, metrics }
    } catch (err: any) {
      setError(err?.message || 'Error al entrenar el modelo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.section
      id="upload"
      className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          📊 Entrenar modelo RBF — Subir o importar dataset
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Sube un archivo desde tu computadora o impórtalo desde Google Drive.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4">
          {/* 📁 Input de archivo */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="file"
              accept=".csv,.xlsx,.json"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="border border-gray-300 dark:border-gray-600 p-2 rounded-lg flex-1 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200"
            />
            <button
              onClick={openPicker}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
            >
              Importar desde Drive
            </button>
          </div>

          {selectedFile && (
            <div className="text-sm text-green-600 dark:text-green-400 mt-2">
              ✅ Archivo importado: <strong>{selectedFile.name}</strong>
            </div>
          )}

          {/* 🔍 Botón analizar dataset */}
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className={`mt-4 w-full py-2.5 rounded-lg font-medium text-white transition-all ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              }`}
          >
            {loading ? 'Analizando...' : '📂 Analizar dataset'}
          </button>

          {/* ⚠️ Error */}
          {error && <div className="text-red-500 text-sm mt-3 text-center">⚠️ {error}</div>}

          {/* 📈 Info dataset */}
          {datasetInfo && (
            <div className="mt-4 text-sm text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
              <p><strong># Entradas (X):</strong> {datasetInfo.inputs_total}</p>
              <p><strong>Entradas (X):</strong> {datasetInfo.input_columns?.join(', ')}</p>
              <p><strong>Salidas (Y):</strong> {datasetInfo.output_columns?.join(', ')}</p>
              <p><strong>Patrones:</strong> {datasetInfo.patterns_total}</p>
            </div>
          )}

          {/* ⚙️ Parámetros */}
          {datasetInfo && (
            <>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <label className="flex flex-col">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Centros RBF</span>
                  <input
                    type="number"
                    min={1}
                    value={numCenters}
                    onChange={(e) => setNumCenters(Number(e.target.value))}
                    className="mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200"
                  />
                </label>
                <label className="flex flex-col">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Error óptimo</span>
                  <input
                    type="number"
                    step={0.01}
                    min={0}
                    value={optimalError}
                    onChange={(e) => setOptimalError(Number(e.target.value))}
                    className="mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200"
                  />
                </label>
              </div>

              <button
                onClick={handleTrain}
                disabled={loading}
                className={`mt-5 w-full py-2.5 rounded-lg font-medium text-white transition-all ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
              >
                {loading ? 'Entrenando...' : '🚀 Entrenar modelo'}
              </button>
            </>
          )}
        </div>
      </div>
    </motion.section>
  )
}
