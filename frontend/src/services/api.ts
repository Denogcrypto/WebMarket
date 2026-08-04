import axios from 'axios'
import { Product, Category } from '@/types'

const api = axios.create({ baseURL: '/api' })

export const productService = {
  getAll: (params?: { q?: string; categoria?: string; orden?: string; estado?: string }) =>
    api.get<Product[]>('/products', { params }).then(r => r.data),

  getById: (id: string) => api.get<Product>(`/products/${id}`).then(r => r.data),

  getDestacados: () => api.get<Product[]>('/products/destacados').then(r => r.data),

  getNuevos: () => api.get<Product[]>('/products/nuevos').then(r => r.data),

  create: (data: Omit<Product, 'id' | 'fecha_creacion' | 'fecha_actualizacion' | 'vistas'>) =>
    api.post<Product>('/products', data).then(r => r.data),

  update: (id: string, data: Partial<Product>) =>
    api.put<Product>(`/products/${id}`, data).then(r => r.data),

  delete: (id: string) => api.delete(`/products/${id}`),
}

export const categoryService = {
  getAll: () => api.get<Category[]>('/categories').then(r => r.data),
}

export const statsService = {
  get: () => api.get('/stats').then(r => r.data),
}
