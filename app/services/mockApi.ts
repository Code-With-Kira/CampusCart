import { mockRepositories } from '~/services/mockRepositories'
import type { CatalogFilters } from '~/types/commerce'
import type { MockApiReads } from '~/types/api'

const mockUsers = mockRepositories.authentication.users()
const mockAddresses = mockRepositories.account.addresses()
const mockCategories = mockRepositories.catalog.categories()
const mockProducts = mockRepositories.catalog.products()
const mockProductPresentations = mockRepositories.catalog.presentations()
const mockCarts = mockRepositories.cart.carts()
const mockCartItems = mockRepositories.cart.items()
const mockOrders = mockRepositories.orders.orders()
const mockOrderItems = mockRepositories.orders.items()
const mockOrderAddresses = mockRepositories.orders.addresses()
const mockOrderStatusHistory = mockRepositories.orders.history()
const mockPayments = mockRepositories.payments.records()
const mockInventoryMovements = mockRepositories.inventory.movements()

function wait<T>(value: T, delay = 180): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(value), delay))
}

export const mockApi = {
  getCatalog(filters?: Partial<CatalogFilters>) {
    let items = mockProductPresentations.map(item => item)

    if (filters?.search?.trim()) {
      const search = filters.search.trim().toLowerCase()
      items = items.filter(({ product }) =>
        product.product_name.toLowerCase().includes(search)
        || product.description.toLowerCase().includes(search)
        || product.sku.toLowerCase().includes(search)
      )
    }

    if (filters?.categoryId) {
      items = items.filter(({ product }) => product.category_id === filters.categoryId)
    }

    if (filters?.sort === 'name') {
      items = [...items].sort((a, b) => a.product.product_name.localeCompare(b.product.product_name))
    } else if (filters?.sort === 'price-asc') {
      items = [...items].sort((a, b) => a.product.price - b.product.price)
    } else if (filters?.sort === 'price-desc') {
      items = [...items].sort((a, b) => b.product.price - a.product.price)
    } else {
      items = [...items].sort((a, b) => Number(b.featured) - Number(a.featured))
    }

    return wait(items)
  },
  getCategories() {
    return wait(mockCategories)
  },
  getProduct(productId: number) {
    return wait(mockProductPresentations.find(item => item.product.product_id === productId) ?? null)
  },
  getCart(userId = 1) {
    const cart = mockCarts.find(item => item.user_id === userId)
    if (!cart) return wait([])
    const items = mockCartItems
      .filter(item => item.cart_id === cart.cart_id)
      .map(item => ({
        cart_item_id: item.cart_item_id,
        product_id: item.product_id,
        product: mockProducts.find(product => product.product_id === item.product_id)!,
        quantity: item.quantity
      }))
    return wait(items)
  },
  getUser(userId = 1) {
    return wait(mockUsers.find(user => user.user_id === userId) ?? mockUsers[0])
  },
  getAddresses(userId = 1) {
    return wait(mockAddresses.filter(address => address.user_id === userId))
  },
  getOrders(userId = 1) {
    const orders = mockOrders.filter(order => order.user_id === userId)
    return wait(orders)
  },
  getOrder(orderId: number) {
    const order = mockOrders.find(item => item.order_id === orderId) ?? null
    if (!order) return wait(null)
    return wait({
      order,
      items: mockOrderItems.filter(item => item.order_id === orderId),
      address: mockOrderAddresses.find(item => item.order_id === orderId) ?? null,
      payment: mockPayments.find(item => item.order_id === orderId) ?? null,
      history: mockOrderStatusHistory.filter(item => item.order_id === orderId)
    })
  },
  getAdminSummary() {
    return wait({
      products: mockProducts,
      categories: mockCategories,
      orders: mockOrders,
      payments: mockPayments,
      inventoryMovements: mockInventoryMovements
    })
  }
} satisfies MockApiReads
