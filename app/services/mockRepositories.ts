import {
  mockAddresses,
  mockUsers
} from '~/data/users'
import { mockCategories, seedCategories } from '~/data/categories'
import {
  mockProducts,
  mockProductPresentations,
  seedPresentations,
  seedProducts
} from '~/data/products'
import {
  mockCarts,
  mockCartItems,
  mockInventoryMovements,
  mockOrderAddresses,
  mockOrderItems,
  mockOrders,
  mockOrderStatusHistory,
  mockPayments
} from '~/data/commerce'

export const mockRepositories = {
  authentication: {
    users: () => mockUsers
  },
  account: {
    addresses: () => mockAddresses
  },
  catalog: {
    products: () => mockProducts,
    seedProducts: () => seedProducts,
    presentations: () => mockProductPresentations,
    seedPresentations: () => seedPresentations,
    categories: () => mockCategories,
    seedCategories: () => seedCategories
  },
  cart: {
    carts: () => mockCarts,
    items: () => mockCartItems
  },
  orders: {
    orders: () => mockOrders,
    items: () => mockOrderItems,
    addresses: () => mockOrderAddresses,
    history: () => mockOrderStatusHistory
  },
  payments: {
    records: () => mockPayments
  },
  inventory: {
    movements: () => mockInventoryMovements
  }
}
