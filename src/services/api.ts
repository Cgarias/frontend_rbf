import axios from 'axios'
import { useRouter } from 'next/navigation'

// 🔗 URL base del backend Django
const API_URL = process.env.NEXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000/api/'

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000, // 30s
})

// ❗ --- AQUÍ ESTÁ LA SOLUCIÓN A TU ERROR ---
// Este 'interceptor' se ejecuta en CADA petición.
api.interceptors.request.use((config) => {
  // 1. Lee el token de acceso guardado en el localStorage
  const token = localStorage.getItem('access_token')
  
  // 2. Si el token existe, lo añade a la cabecera 'Authorization'
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})


// -------------------------------------------
// 🚀 SERVICIOS DE AUTENTICACIÓN
// -------------------------------------------

export const loginUser = async (credentials: any) => {
  // Llama al endpoint de Djoser/JWT para crear un token
  const response = await api.post('auth/jwt/create/', credentials)
  if (response.data.access) {
    // Guarda el token en localStorage
    localStorage.setItem('access_token', response.data.access)
    localStorage.setItem('refresh_token', response.data.refresh)
  }
  return response.data
}

export const registerUser = async (userData: any) => {
  // Llama al endpoint de Djoser para crear un usuario
  const response = await api.post('auth/users/', userData)
  return response.data
}

export const logoutUser = () => {
  // Simplemente borra los tokens
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

// -------------------------------------------
// 🤖 SERVICIOS DEL MODELO RBF
// -------------------------------------------

export const analyzeDataset = async (
  file: File | null,
  googleDriveUrl: string | null
) => {
  const formData = new FormData()
  if (file) {
    formData.append('file', file)
  } else if (googleDriveUrl) {
    formData.append('google_drive_url', googleDriveUrl)
  } else {
    throw new Error('Debe proporcionar un archivo o una URL.')
  }
  
  const response = await api.post('dataset-info/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export const trainRBF = async (
  datasetId: number,
  numCenters: number,
  optimalError: number
) => {
  const url = `dataset/${datasetId}/train/`
  const body = {
    num_centers: numCenters,
    optimal_error: optimalError,
  }
  const response = await api.post(url, body)
  return response.data
}

export const fetchTestPredictions = async (modelId: number) => {
  const url = `model/${modelId}/predict/test/`
  const response = await api.get(url)
  return response.data
}

export const predictManual = async (
  modelId: number,
  inputs: (string | number)[][]
) => {
  const url = `model/${modelId}/predict/manual/`
  const body = { inputs: inputs }
  const response = await api.post(url, body)
  return response.data
}

export default api