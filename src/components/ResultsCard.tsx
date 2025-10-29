'use client'

import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ScatterChart,
  Scatter,
  ResponsiveContainer,
} from 'recharts'
import YrVsYdChart from './charts/YrVsYdChart'
import { motion } from 'framer-motion'

interface ResultsCardProps {
  results?: any
}

// Tipos para las gráficas
interface ErrorData {
  name: string
  EG: number
  Optimal: number
}

interface ScatterData {
  x: number
  y: number
}

export default function ResultsCard({ results }: ResultsCardProps) {
  if (!results) return null

  // --- Datos para Error vs Optimal ---
  const errorData: ErrorData[] = [
    { name: 'Entrenamiento', EG: results.metrics.train.EG, Optimal: results.config.optimal_error },
    { name: 'Prueba', EG: results.metrics.test.EG, Optimal: results.config.optimal_error },
  ]

  // --- Datos para Scatter Yd vs Yr ---
  const trainScatter: ScatterData[] =
    results.graphs?.train?.Yd?.map((y: number, i: number) => ({
      x: y,
      y: results.graphs.train.Yr[i],
    })) || []

  const testScatter: ScatterData[] =
    results.graphs?.test?.Yd?.map((y: number, i: number) => ({
      x: y,
      y: results.graphs.test.Yr[i],
    })) || []

  return (
    <motion.section
      id="results"
      className="card mt-6 p-6 bg-white shadow-md rounded-lg"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-lg font-semibold">Resultados del entrenamiento</h2>
      <p className="text-sm text-gray-500 mt-1">
        Métricas y artefactos generados por el servidor.
      </p>

      {/* Métricas Train */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <MetricCard label="EG" value={results.metrics.train.EG} />
        <MetricCard label="MAE" value={results.metrics.train.MAE} />
        <MetricCard label="RMSE" value={results.metrics.train.RMSE} />
      </div>

      {/* Métricas Test */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <MetricCard label="EG (Test)" value={results.metrics.test.EG} />
        <MetricCard label="MAE (Test)" value={results.metrics.test.MAE} />
        <MetricCard label="RMSE (Test)" value={results.metrics.test.RMSE} />
      </div>

      {/* Yd vs Yr con componente Chart.js */}
      {results.graphs && (
        <div className="mt-6">
          <h3 className="font-medium mb-2">Yd vs Yr (Entrenamiento y Prueba)</h3>
          <YrVsYdChart
            trainYd={results.graphs.train.Yd || []}
            trainYr={results.graphs.train.Yr || []}
            testYd={results.graphs.test.Yd || []}
            testYr={results.graphs.test.Yr || []}
          />
        </div>
      )}

      {/* Error vs Optimal */}
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={errorData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="EG" stroke="#8884d8" />
            <Line type="monotone" dataKey="Optimal" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Scatter Yd vs Yr */}
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="x" name="Yd" />
            <YAxis type="number" dataKey="y" name="Yr" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter name="Train" data={trainScatter} fill="#8884d8" />
            <Scatter name="Test" data={testScatter} fill="#82ca9d" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Archivos guardados */}
      {results.saved_files && (
        <div className="mt-6">
          <h3 className="font-medium">Archivos guardados</h3>
          <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
            {results.saved_files.map((f: string) => (
              <li key={f}>
                <a className="underline" href={f} target="_blank" rel="noreferrer">
                  {f.split('/').pop()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mapeos de etiquetas */}
      {results.label_mappings && (
        <div className="mt-6">
          <h3 className="font-medium">Mapeos de etiquetas</h3>
          <pre className="text-xs overflow-auto p-2 bg-gray-50 rounded mt-2">
            {JSON.stringify(results.label_mappings, null, 2)}
          </pre>
        </div>
      )}
    </motion.section>
  )
}

// Componente auxiliar para tarjetas de métricas
function MetricCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="p-4 bg-gray-50 rounded text-center">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-xl font-semibold">{value?.toFixed(4) ?? '—'}</div>
    </div>
  )
}
