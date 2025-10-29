import axios from 'axios'


const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000/api'


const api = axios.create({
baseURL: BASE,
timeout: 20000,
})


export async function trainModel(formData: FormData) {
const resp = await api.post('/train/', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
return resp.data
}


export async function predict(inputs: number[]) {
const resp = await api.post('/predict/', { inputs })
return resp.data
}


export default api