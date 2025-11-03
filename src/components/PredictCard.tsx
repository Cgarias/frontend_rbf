'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { fetchTestPredictions, predictManual } from '../services/api'
// ❗ Importa los servicios correctos

interface Prediccion {
  index: number
  inputs: (string | number)[] // 👈 Acepta texto o números
  Yd?: string | number // 👈 Acepta texto o números
  Yr: string | number // 👈 Acepta texto o números
}

// ❗ --- 1. ACEPTA EL PROP 'modelId' ---
export default function PredictCard({ modelId }: { modelId: number | null }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [testPreds, setTestPreds] = useState<Prediccion[]>([])
  const [loadingTest, setLoadingTest] = useState(false)

  // ❗ Estado de la tabla manual, ahora permite texto
  const [manualRows, setManualRows] = useState<(string | number)[][]>([
    ['', '', ''], // Inicia con strings vacíos
  ])
  const [manualResults, setManualResults] = useState<Prediccion[]>([])

  // 🔹 Obtener predicciones del 30 % de prueba
  async function fetchTestPreds() {
    // ❗ 2. Comprueba si tenemos un ID
    if (!modelId) {
      setError('Primero debes entrenar un modelo.')
      return
    }

    setError(null)
    setTestPreds([])
    try {
      setLoadingTest(true)
      // ❗ 3. Llama al servicio correcto con el ID
      const data = await fetchTestPredictions(modelId)

      if (data.predicciones) {
        const preds = data.predicciones.map((p: any, i: number) => ({
          index: i + 1,
          inputs: p.inputs,
          Yd: p.Yd,
          Yr: p.Yr,
        }))
        setTestPreds(preds)
      } else {
        throw new Error(data.error || 'No se pudieron obtener las predicciones de prueba.')
      }
    } catch (err: any) {
      setError(err?.message || 'Error al obtener las predicciones.')
    } finally {
      setLoadingTest(false)
    }
  }

  // 🔹 Simulación manual (modo tabla)
  async function handlePredictTable() {
    if (!modelId) {
      setError('Primero debes entrenar un modelo.')
      return
    }
    setError(null)
    setManualResults([])
    
    // ❗ Valida que las filas no estén vacías
    const validRows = manualRows.filter(row => row.some(cell => cell !== ''))
    if (validRows.length === 0) {
      setError('Añade valores a la tabla para predecir.')
      return
    }

    try {
      setLoading(true)
      
      // ❗ 4. Llama a 'predictManual' UNA VEZ con todas las filas
      const data = await predictManual(modelId, validRows)

      if (data.predicted_output) {
        const results: Prediccion[] = data.predicted_output.map((output: any, i: number) => ({
          index: i + 1,
          inputs: validRows[i],
          Yr: output,
        }))
        setManualResults(results)
      } else {
        throw new Error(data.error || 'La respuesta no tuvo un formato correcto.')
      }

    } catch (err: any) {
      setError(err?.message || 'Error al procesar las simulaciones manuales.')
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Añadir o editar filas
  const addRow = () => {
    const numCols = manualRows[0]?.length || 3
    setManualRows([...manualRows, Array(numCols).fill('')])
  }

  // ❗ Actualiza la celda (permite texto)
  const updateCell = (r: number, c: number, val: string) => {
    const newRows = [...manualRows]
    // Intenta convertir a número, si falla, guarda como string
    const numVal = parseFloat(val)
    newRows[r][c] = isNaN(numVal) || val.endsWith('.') ? val : numVal
    setManualRows(newRows)
  }
  
  // ❗ Adapta el número de columnas de la tabla
  const updateColCount = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newColNum = parseInt(e.target.value, 10)
    if (isNaN(newColNum) || newColNum < 1) return;
    setManualRows(rows => rows.map(row => {
      const newRow = [...row]
      while (newRow.length < newColNum) newRow.push('')
      while (newRow.length > newColNum) newRow.pop()
      return newRow
    }))
  }

  return (
    <motion.section
      id="predict"
      className="rounded-2xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm p-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        🤖 Simulación / Predicción
      </h2>
      
      {/* ... (Botón para cargar resultados del 30 %) ... */}
      <div className="mt-5 flex flex-col sm:flex-row gap-3 items-center">
         <button
           onClick={fetchTestPreds}
           disabled={loadingTest || !modelId}
           className={`px-4 py-2 rounded-lg font-medium text-white transition-all ${
             loadingTest
               ? 'bg-gray-500 cursor-wait'
               : !modelId
               ? 'bg-gray-400 cursor-not-allowed'
               : 'bg-indigo-600 hover:bg-indigo-700'
           }`}
         >
           {loadingTest ? 'Cargando...' : '📊 Ver resultados del 30 %'}
         </button>
         {!modelId && <span className="text-xs text-gray-500">Debes entrenar un modelo primero</span>}
      </div>

      {/* 🧠 Tabla de resultados del 30 % */}
      {testPreds.length > 0 && (
        <div className="mt-6">
          <h3 className="text-base font-medium mb-2 text-gray-800 dark:text-gray-200">
            Resultados del 30 % de prueba
          </h3>
          <div className="overflow-x-auto border rounded-lg">
            <table className="min-w-full text-sm text-left border-collapse">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Entradas (Reales)</th>
                  <th className="px-3 py-2">Y esperado (Yd)</th>
                  <th className="px-3 py-2">Y modelo (Yr)</th>
                  {/* <th className="px-3 py-2">Error</th> */}
                </tr>
              </thead>
              <tbody>
                {testPreds.map((p) => (
                  <tr
                    key={p.index}
                    className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/60"
                  >
                    <td className="px-3 py-1">{p.index}</td>
                    <td className="px-3 py-1 font-mono">[{p.inputs.join(', ')}]</td>
                    <td className="px-3 py-1 font-semibold">{p.Yd?.toString()}</td>
                    <td className="px-3 py-1 font-semibold">{p.Yr?.toString()}</td>
                    {/* <td>...</td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 🧠 Modo tabla */}
      <div className="mt-10">
        <h3 className="text-base font-medium mb-2 text-gray-800 dark:text-gray-200">
          ✍️ Simulación manual (modo tabla)
        </h3>
        
        <div className="mb-3">
          <label className="text-sm text-gray-600 dark:text-gray-400 mr-2">
            Número de columnas de entrada:
          </label>
          <select 
            onChange={updateColCount}
            value={manualRows[0]?.length || 0}
            className="p-1 border rounded-lg bg-gray-50 dark:bg-gray-800"
          >
            {[...Array(10).keys()].map(i => (
              <option key={i+1} value={i+1}>{i+1}</option>
            ))}
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-collapse">
            <thead>
              <tr>
                <th>#</th>
                {manualRows[0]?.map((_, j) => (
                  <th key={j}>X{j+1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {manualRows.map((row, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  {row.map((val, j) => (
                    <td key={j} className="p-1">
                      <input
                        // ❗ Tipo texto para aceptar "Gyr", etc.
                        type="text" 
                        value={val}
                        onChange={(e) => updateCell(i, j, e.target.value)}
                        className="border rounded p-1 w-24 text-center bg-gray-50 dark:bg-gray-800"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex gap-3">
          <button
            onClick={addRow}
            className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
          >
            ➕ Agregar fila
          </button>
          <button
            onClick={handlePredictTable}
            disabled={loading || !modelId}
            className={`px-3 py-1 rounded-lg text-white ${
              loading
                ? 'bg-gray-500 cursor-wait'
                : !modelId
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            🧠 Simular tabla
          </button>
        </div>

        {manualResults.length > 0 && (
          <div className="mt-5 border rounded-lg p-3 bg-gray-50 dark:bg-gray-800">
            <h4 className="font-medium mb-2">Resultados manuales:</h4>
            <ul className="text-sm text-gray-700 dark:text-gray-300 font-mono">
              {manualResults.map((r) => (
                <li key={r.index}>
                  Fila {r.index}: Predicción = <strong>{r.Yr?.toString()}</strong>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {error && <div className="mt-3 text-red-500 text-sm">{error}</div>}
    </motion.section>
  )
}