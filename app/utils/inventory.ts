import type { Product } from '~/types/entities'

export const LOW_STOCK_THRESHOLD = 5

type StockAvailability = Pick<Product, 'status' | 'stock_quantity'>

export function isOutOfStock(product: StockAvailability) {
  return product.stock_quantity === 0 || product.status === 'out_of_stock'
}

export function isLowStock(product: StockAvailability) {
  return product.stock_quantity > 0
    && product.stock_quantity <= LOW_STOCK_THRESHOLD
    && !isOutOfStock(product)
}

export function isProductAvailable(product: StockAvailability) {
  return product.status === 'available' && product.stock_quantity > 0
}
