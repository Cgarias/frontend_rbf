'use client'
import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)


export default function YrVsYdChart({ data }: { data: any }) {
    const labels = (data.train_yd || []).map((_: any, i: number) => `#${i + 1}`)
    const chartData = {
        labels,
        datasets: [
            { label: 'Yd (Esperado)', data: data.train_yd || [], tension: 0.2, fill: false },
            { label: 'Yr (Predicho)', data: data.train_yr || [], tension: 0.2, fill: false }
        ]
    }


    return (
        <div className="bg-white p-4 rounded shadow">
            <Line data={chartData} />
        </div>
    )
}