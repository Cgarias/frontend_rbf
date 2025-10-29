'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { trainModel } from '../services/api'

interface UploadCardProps {
  onTrained: (res: any) => void
}

export default function UploadCard({ onTrained }: UploadCardProps) {
  const [file, setFile] = useState<File | null>(null)
  const [numCenters, setNumCenters] = useState(3)
  const [optimalError, setOptimalError] = useState(0.1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!file) { setError('Selecciona un archivo'); return }
    setLoading(true); setError(null)
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('num_centers', String(numCenters))
      fd.append('optimal_error', String(optimalError))
      const res = await trainModel(fd)
      onTrained(res)
    } catch (err: any) {
      setError(err?.response?.data?.error || err?.message || 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.section
      id="upload"
      className="card p-4 mt-6 bg-gray-50 rounded shadow-sm"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-lg font-medium">Entrenar modelo — Subir dataset</h2>
      <p className="text-sm text-gray-500 mt-1">
        Soporta CSV, XLSX y JSON. El backend detecta la columna objetivo automáticamente si no la indicas.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3">
        <input
          type="file"
          accept=".csv,.xlsx,.json"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="border p-2 rounded"
        />

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col">
            <span className="text-sm text-gray-600">Centros RBF</span>
            <input
              type="number"
              min={1}
              value={numCenters}
              onChange={(e) => setNumCenters(Number(e.target.value))}
              className="mt-1 p-2 border rounded"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-sm text-gray-600">Error óptimo</span>
            <input
              type="number"
              step={0.01}
              min={0}
              value={optimalError}
              onChange={(e) => setOptimalError(Number(e.target.value))}
              className="mt-1 p-2 border rounded"
            />
          </label>
        </div>

        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Entrenando...' : 'Entrenar'}
          </button>
          <div className="text-sm text-gray-500">
            Envía el dataset y espera la respuesta del backend.
          </div>
        </div>

        {error && <div className="text-red-500 text-sm">{error}</div>}
      </div>
    </motion.section>
  )
}
