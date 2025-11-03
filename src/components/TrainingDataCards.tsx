'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface TrainingDataCardProps {
  trainData?: any[]
}

export default function TrainingDataCard({ trainData }: TrainingDataCardProps) {
  const hasData = trainData && trainData.length > 0
  const columns = hasData ? Object.keys(trainData[0]) : []

  return (
    <motion.div
      className="rounded-2xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm overflow-hidden flex flex-col h-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* 🧠 Encabezado */}
      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-200/50 dark:bg-gray-800/70">
        <h3 className="text-base md:text-lg font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2">
          📊 Datos del 70% de Entrenamiento
        </h3>
      </div>

      {/* 📄 Contenido */}
      {!hasData ? (
        <div className="p-4 text-gray-500 dark:text-gray-400 text-sm flex-1 flex items-center justify-center">
          Cargando datos del entrenamiento...
        </div>
      ) : (
        <div className="max-h-[450px] overflow-auto flex-1">
          <table className="min-w-full text-sm text-left">
            <thead className="sticky top-0 bg-gray-300/60 dark:bg-gray-800/80 backdrop-blur-sm">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="px-3 py-2 font-medium border-b border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trainData!.map((row, idx) => (
                <tr
                  key={idx}
                  className={`${
                    idx % 2 === 0
                      ? 'bg-gray-50 dark:bg-gray-900'
                      : 'bg-gray-100 dark:bg-gray-800'
                  } hover:bg-gray-200/70 dark:hover:bg-gray-700/80 transition-colors`}
                >
                  {columns.map((col) => (
                    <td
                      key={col}
                      className="px-3 py-2 border-b border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 whitespace-nowrap"
                    >
                      {row[col]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  )
}
