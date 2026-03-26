import axios from "axios";
import { jwtDecode } from "jwt-decode";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/'
})

api.interceptors.request.use( // api interceptor. when makes request it will simply add the token to the request
    (config) => {
        const token = localStorage.getItem("access") //gets the access token if in local storage
        if(token){
            const decoded = jwtDecode(token)
            const expiry_date = decoded.exp
            const current_time = Date.now() / 1000
            if(expiry_date > current_time){
                config.headers.Authorization = `Bearer ${token}`
            }

        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default api

// Build absolute media URL from a relative image/file path returned by the API.
// Usage: <img src={mediaUrl(product.image)} />
export const mediaUrl = (path) => {
    if(!path) return ''
    const base = (api.defaults.baseURL || '').replace(/\/$/, '')
    return `${base}${path}`
}