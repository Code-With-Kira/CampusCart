export interface User {
  user_id: number
  first_name: string
  last_name: string
  email: string
  password_hash: string
  role: string
  account_status: string
  created_at: string
  updated_at: string
}

export interface Address {
  address_id: number
  user_id: number
  address_label: string
  recipient_name: string
  phone_number: string
  barangay: string
  city: string
  is_default: boolean
  created_at: string
}

export interface Category {
  category_id: number
  category_name: string
  description: string
  status: string
  created_at: string
  updated_at: string
}

export interface Product {
  product_id: number
  category_id: number
  sku: string
  product_name: string
  description: string
  price: number
  stock_quantity: number
  status: string
  created_at: string
  updated_at: string
}

export interface Cart {
  cart_id: number
  user_id: number
  created_at: string
  updated_at: string
}

export interface CartItem {
  cart_item_id: number
  cart_id: number
  product_id: number
  quantity: number
  created_at: string
  updated_at: string
}

export interface Order {
  order_id: number
  user_id: number
  order_number: string
  subtotal: number
  shipping_fee: number
  total_amount: number
  order_status: string
  placed_at: string
  created_at: string
  updated_at: string
}

export interface OrderItem {
  order_item_id: number
  order_id: number
  product_id: number
  product_name: string
  quantity: number
  unit_price: number
  subtotal: number
}

export interface Payment {
  payment_id: number
  order_id: number
  payment_method: string
  payment_status: string
  amount: number
  payment_reference: string
  paid_at: string
  created_at: string
}

export interface OrderAddress {
  order_address_id: number
  order_id: number
  recipient_name: string
  phone_number: string
  barangay: string
  city: string
}

export interface InventoryMovement {
  movement_id: number
  product_id: number
  order_id: number
  created_by: number
  movement_type: string
  quantity_change: number
  notes: string
  created_at: string
}

export interface OrderStatusHistory {
  status_history_id: number
  order_id: number
  changed_by: number
  status: string
  remarks: string
  created_at: string
}
