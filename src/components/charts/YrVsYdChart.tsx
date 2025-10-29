'use client'

import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

interface YrVsYdChartProps {
  trainYd: number[]
  trainYr: number[]
  testYd: number[]
  testYr: number[]
}

export default function YrVsYdChart({ trainYd, trainYr, testYd, testYr }: YrVsYdChartProps) {
  const trainLabels = trainYd.map((_, i) => `#${i + 1}`)
  const testLabels = testYd.map((_, i) => `#${i + 1}`)

  const trainData = {
    labels: trainLabels,
    datasets: [
      { label: 'Yd (Esperado)', data: trainYd, borderColor: 'blue', tension: 0.2, fill: false },
      { label: 'Yr (Predicho)', data: trainYr, borderColor: 'red', tension: 0.2, fill: false }
    ]
  }

  const testData = {
    labels: testLabels,
    datasets: [
      { label: 'Yd (Esperado)', data: testYd, borderColor: 'blue', tension: 0.2, fill: false },
      { label: 'Yr (Predicho)', data: testYr, borderColor: 'red', tension: 0.2, fill: false }
    ]
  }

  return (
    <div className="grid gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-sm font-medium mb-2">Entrenamiento</h3>
        <Line data={trainData} />
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-sm font-medium mb-2">Prueba</h3>
        <Line data={testData} />
      </div>
    </div>
  )
}
