export interface Product {
  id: number
  title: string
  price: number
  image: string
  category: string
  description: string
}

export interface User {
  name: string
  email: string
  password: string
}

export interface CartItem {
  product: Product
  quantity: number
}
