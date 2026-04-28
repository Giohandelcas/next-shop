export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export type CartItem = {
  product: Product
  quantity: number
}

export type OrderItem = {
  id: number
  productId: number
  title: string
  price: number
  quantity: number
}

export type Order = {
  id: number
  name: string
  email: string
  address: string
  total: number
  createdAt: Date
  items: OrderItem[]
}
