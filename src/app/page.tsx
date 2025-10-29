'use client'
import React, { useState } from 'react'
import Header from '../components/Header'
import UploadCard from '../components/UploadCard'
import ResultsCard from '../components/ResultsCard'
import PredictCard from '../components/PredictCard'
import DatasetInfoCard from '../components/DatasetInfoCard'


export default function Page() {
    const [results, setResults] = useState<any | undefined>(undefined)


    return (
        <div>
            <Header />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <UploadCard onTrained={(r) => setResults(r)} />
                <DatasetInfoCard datasetInfo={results?.dataset_info} />
                <div>
                    <PredictCard />
                    <ResultsCard results={results} />
                </div>
            </div>


            <footer className="text-sm text-gray-500 text-center py-8">Hecho para tu examen — Frontend Next.js (App Router) • Tema claro</footer>
        </div>
    )
}