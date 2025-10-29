'use client'
import React from 'react'
import YrVsYdChart from './charts/YrVsYdChart'
import { motion } from 'framer-motion'


export default function ResultsCard({ results }: { results?: any }) {
    console.log('Results:', results)
    if (!results) return null
    return (
        <motion.section id="results" className="card mt-6" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-lg font-medium">Resultados del entrenamiento</h2>
            <p className="text-sm text-gray-500 mt-1">Métricas y artefactos generados por el servidor.</p>


            <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded">
                    <div className="text-sm text-gray-500">EG</div>
                    <div className="text-xl font-semibold">{results.metrics.train?.EG?.toFixed(4) ?? '—'}</div>
                </div>
                <div className="p-4 bg-gray-50 rounded">
                    <div className="text-sm text-gray-500">MAE</div>
                    <div className="text-xl font-semibold">{results.metrics.train?.MAE?.toFixed(4) ?? '—'}</div>
                </div>
                <div className="p-4 bg-gray-50 rounded">
                    <div className="text-sm text-gray-500">RMSE</div>
                    <div className="text-xl font-semibold">{results.metrics.train?.RMSE?.toFixed(4) ?? '—'}</div>
                </div>
            </div>

            {/* Opcional: métricas de test */}
            <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded">
                    <div className="text-sm text-gray-500">EG (Test)</div>
                    <div className="text-xl font-semibold">{results.metrics.test?.EG?.toFixed(4) ?? '—'}</div>
                </div>
                <div className="p-4 bg-gray-50 rounded">
                    <div className="text-sm text-gray-500">MAE (Test)</div>
                    <div className="text-xl font-semibold">{results.metrics.test?.MAE?.toFixed(4) ?? '—'}</div>
                </div>
                <div className="p-4 bg-gray-50 rounded">
                    <div className="text-sm text-gray-500">RMSE (Test)</div>
                    <div className="text-xl font-semibold">{results.metrics.test?.RMSE?.toFixed(4) ?? '—'}</div>
                </div>
            </div>


            {results.train_yd && results.train_yr && (
                <div className="mt-6">
                    <YrVsYdChart data={results} />
                </div>
            )}


            {results.saved_files && (
                <div className="mt-6">
                    <h3 className="font-medium">Archivos guardados</h3>
                    <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
                        {results.saved_files.map((f: string) => (
                            <li key={f}><a className="underline" href={f} target="_blank" rel="noreferrer">{f.split('/').pop()}</a></li>
                        ))}
                    </ul>
                </div>
            )}


            {results.label_mappings && (
                <div className="mt-6">
                    <h3 className="font-medium">Mapeos de etiquetas</h3>
                    <pre className="text-xs overflow-auto p-2 bg-gray-50 rounded mt-2">{JSON.stringify(results.label_mappings, null, 2)}</pre>
                </div>
            )}
        </motion.section>
    )
}