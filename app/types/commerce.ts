import type { CartItem, Category, Product } from './entities'

export interface CartLine {
  cart_item_id: number
  product_id: number
  product: Product
  quantity: number
}

export interface CatalogFilters {
  search: string
  categoryId: number | null
  sort: 'featured' | 'name' | 'price-asc' | 'price-desc'
  page: number
  pageSize: number
}

export interface CheckoutAddress {
  recipient_name: string
  phone_number: string
  barangay: string
  city: string
}

export interface CheckoutPayment {
  payment_method: string
  payment_reference: string
}

export interface CartSnapshot {
  items: CartLine[]
  subtotal: number
  shipping_fee: number
  total_amount: number
}

export interface MockCartPayload {
  cartItems: CartItem[]
  categories: Category[]
  products: Product[]
}

export interface CatalogProductPresentation {
  product: Product
  image_url: string
  featured: boolean
}
