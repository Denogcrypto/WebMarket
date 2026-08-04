export interface Product {
  id: string
  nombre: string
  descripcion: string
  precio: number
  categoria: string
  stock: number
  imagenes: string[]
  vendedor: string
  estado: string
  fecha_creacion: string
  fecha_actualizacion: string
  vistas: number
}

export interface Category {
  id: string
  nombre: string
  icono: string
}

export interface CartItem {
  product: Product
  cantidad: number
}
