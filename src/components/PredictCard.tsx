'use client'
import React, { useState } from 'react'
import { predict } from '../services/api'
import { motion } from 'framer-motion'


export default function PredictCard() {
    const [inputs, setInputs] = useState('')
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState<number[] | null>(null)
    const [error, setError] = useState<string | null>(null)


    async function handlePredict() {
        setError(null); setResult(null)
        try {
            const arr = inputs.split(',').map(s => Number(s.trim())).filter(n => !Number.isNaN(n))
            if (arr.length === 0) return setError('Ingresa valores separados por comas')
            setLoading(true)
            const res = await predict(arr)
            setResult(res?.Yr ?? res?.yr ?? null)
        } catch (err: any) { setError(err?.response?.data?.error || err?.message || 'Error') }
        finally { setLoading(false) }
    }


    return (
        <motion.section
            id="predict"
            className="card mt-6"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <h2 className="text-lg font-medium">Simulación / Predicción</h2>
            <p className="text-sm text-gray-500 mt-1">Introduce los valores de entrada en el mismo orden que el dataset (separados por comas).</p>


            <div className="mt-4 grid grid-cols-1 gap-3">
                <input value={inputs} onChange={(e) => setInputs(e.target.value)} placeholder="ej: 1.0, 0.5, 3" className="p-2 border rounded" />
                <div className="flex items-center gap-3">
                    <button className="btn-primary" onClick={handlePredict} disabled={loading}>{loading ? 'Calculando...' : 'Predecir'}</button>
                    {result && <div className="text-sm text-gray-700">Resultado: <strong>{result.join(', ')}</strong></div>}
                </div>
                {error && <div className="text-red-500 text-sm">{error}</div>}
            </div>
        </motion.section>
    )
}