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

  const metrics = results.metrics || { train: {}, test: {} }
  const config = results.config || {}
  const graphs = results.graphs || { train: {}, test: {} }

  const errorData: ErrorData[] = [
    {
      name: 'Entrenamiento',
      EG: metrics.train?.EG,
      Optimal: config.optimal_error,
    },
    {
      name: 'Prueba',
      EG: metrics.test?.EG,
      Optimal: config.optimal_error,
    },
  ]

  const trainScatter: ScatterData[] =
    graphs.train?.Yd?.map((y: number, i: number) => ({
      x: y,
      y: graphs.train.Yr[i],
    })) || []

  const testScatter: ScatterData[] =
    graphs.test?.Yd?.map((y: number, i: number) => ({
      x: y,
      y: graphs.test.Yr[i],
    })) || []

  return (
    <motion.section
      id="results"
      className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-lg font-semibold">Resultados del entrenamiento</h2>
      <p className="text-sm text-gray-500 mt-1">
        Métricas y artefactos generados por el servidor.
      </p>

      {/* Indicador de convergencia */}
      <div className="mt-4 flex gap-3 flex-wrap">
        <ConvergenceBadge
          label="Entrenamiento"
          converged={metrics.train?.converged}
        />
        <ConvergenceBadge
          label="Prueba"
          converged={metrics.test?.converged}
        />
      </div>

      {/* Métricas */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <MetricCard label="EG" value={metrics.train?.EG} />
        <MetricCard label="MAE" value={metrics.train?.MAE} />
        <MetricCard label="RMSE" value={metrics.train?.RMSE} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <MetricCard label="EG (Test)" value={metrics.test?.EG} />
        <MetricCard label="MAE (Test)" value={metrics.test?.MAE} />
        <MetricCard label="RMSE (Test)" value={metrics.test?.RMSE} />
      </div>

      {/* Gráfica Yd vs Yr */}
      {results.graphs && (
        <div className="mt-6">
          <h3 className="font-medium mb-2">Yd vs Yr (Entrenamiento y Prueba)</h3>
          <YrVsYdChart
            trainYd={graphs.train?.Yd || []} // 👈 Acceso seguro
            trainYr={graphs.train?.Yr || []}
            testYd={graphs.test?.Yd || []}
            testYr={graphs.test?.Yr || []}
          />
        </div>
      )}

      {/* Error vs Óptimo */}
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

      {/* Scatter */}
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="x" name="Yd" />
            <YAxis type="number" dataKey="y" name="Yr" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name="Train" data={trainScatter} fill="#8884d8" />
            <Scatter name="Test" data={testScatter} fill="#82ca9d" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  )
}

/* 🔹 Tarjeta de métrica */
const MetricCard = ({ label, value }: { label: string; value: number }) => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-center border border-gray-300 dark:border-gray-700">
    <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
      {value !== undefined && value !== null ? value.toFixed(4) : '—'}
    </p>
  </div>
)

/* 🔹 Indicador de convergencia */
const ConvergenceBadge = ({
  label,
  converged,
}: {
  label: string
  converged: boolean
}) => (
  <div
    className={`px-4 py-1 rounded-full text-sm font-medium ${converged
      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      }`}
  >
    {label}: {converged ? 'Convergió ✅' : 'No Convergió ❌'}
  </div>
)
