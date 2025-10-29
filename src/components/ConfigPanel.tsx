import React from 'react'


// The training flow has been simplified: configuration is collected in the uploader and sent to /train/.
// Keep this component as a placeholder for future advanced options (validation, early stopping, seed, etc.)


export default function ConfigPanel() {
return (
<section id="config" className="bg-white rounded-lg shadow p-6">
<h2 className="text-lg font-medium mb-4">Opciones avanzadas</h2>
<p className="text-sm text-gray-600">Las opciones principales (centros, error objetivo) se configuran al subir el dataset. Aquí puedes añadir más parámetros si tu backend los soporta.</p>
</section>
)
}