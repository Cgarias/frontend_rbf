// components/DatasetInfoCard.tsx
'use client'
import React from 'react'
import { motion } from 'framer-motion'

interface DatasetInfo {
    patterns_total: number
    input_columns: string[]
    output_column: string
}

export default function DatasetInfoCard({ datasetInfo }: { datasetInfo?: DatasetInfo }) {
    if (!datasetInfo) return null

    return (
        <motion.div
            className="card p-4 mt-6 bg-gray-50 rounded shadow-sm"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <h3 className="text-lg font-medium mb-2">Información del Dataset</h3>
            <div className="text-sm text-gray-600 space-y-1">
                <div><strong>Total de patrones:</strong> {datasetInfo.patterns_total}</div>
                <div><strong>Columnas de entrada:</strong> {datasetInfo.input_columns.join(", ")}</div>
                <div><strong>Columna de salida:</strong> {datasetInfo.output_column}</div>
            </div>
        </motion.div>
    )
}
