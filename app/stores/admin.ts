import { defineStore } from 'pinia'
import { mockRepositories } from '~/services/mockRepositories'
import type {
  Category,
  InventoryMovement,
  Product
} from '~/types/entities'
import { isLowStock, isOutOfStock } from '~/utils/inventory'

const mockUsers = mockRepositories.authentication.users()
const mockCategories = mockRepositories.catalog.categories()
const mockOrders = mockRepositories.orders.orders()
const mockOrderItems = mockRepositories.orders.items()
const mockPayments = mockRepositories.payments.records()
const mockInventoryMovements = mockRepositories.inventory.movements()
const mockOrderStatusHistory = mockRepositories.orders.history()

export const useAdminStore = defineStore('admin', () => {
  const authStore = useAuthStore()
  const catalogStore = useCatalogStore()
  const ordersStore = useOrdersStore()

  const inventoryMovements = computed(() => ordersStore.inventoryMovements)
  const payments = computed(() => ordersStore.payments)
  const customers = computed(() => mockUsers.filter(user => user.role === 'customer'))
  const orders = computed(() => ordersStore.allOrders)
  const orderItems = computed(() => ordersStore.orderItems)
  const orderAddresses = computed(() => ordersStore.orderAddresses)
  const loading = ref(false)
  const error = ref('')

  function persist() {
    ordersStore.persist()
  }

  function restore() {
    ordersStore.restore()
  }

  async function loadAdminRecords() {
    loading.value = true
    error.value = ''
    await new Promise(resolve => setTimeout(resolve, 180))
    try {
      restore()
    } catch {
      error.value = 'Administrator records could not be loaded.'
    } finally {
      loading.value = false
    }
  }

  function upsertProduct(product: Product, imageUrl?: string, featured = false) {
    catalogStore.upsertProduct(product, imageUrl, featured)
  }

  function upsertCategory(category: Category) {
    catalogStore.upsertCategory(category)
  }

  function recordInventoryMovement(input: Omit<InventoryMovement, 'movement_id' | 'created_at'>) {
    if (!catalogStore.updateStock(input.product_id, input.quantity_change)) return false
    const now = new Date().toISOString()
    const movement: InventoryMovement = {
      ...input,
      movement_id: Math.max(0, ...ordersStore.inventoryMovements.map(item => item.movement_id)) + 1,
      created_at: now
    }
    mockInventoryMovements.push(movement)
    ordersStore.inventoryMovements.push(movement)
    persist()
    return true
  }

  function updateOrderStatus(orderId: number, status: string, remarks = '') {
    const centralOrder = mockOrders.find(item => item.order_id === orderId)
    const storeOrder = ordersStore.allOrders.find(item => item.order_id === orderId)
    if (!centralOrder && !storeOrder) return false
    const updated = centralOrder ?? storeOrder
    if (!updated) return false
    if (updated.order_status === status) return true
    const now = new Date().toISOString()
    updated.order_status = status
    updated.updated_at = now
    if (storeOrder && storeOrder !== centralOrder) Object.assign(storeOrder, updated)

    const nextHistoryId = Math.max(
      0,
      ...mockOrderStatusHistory.map(item => item.status_history_id),
      ...ordersStore.statusHistory.map(item => item.status_history_id)
    ) + 1
    const changedBy = authStore.user?.role === 'administrator'
      ? authStore.user.user_id
      : 3
    const history = {
      status_history_id: nextHistoryId,
      order_id: orderId,
      changed_by: changedBy,
      status,
      remarks,
      created_at: now
    }
    mockOrderStatusHistory.push(history)
    ordersStore.statusHistory.push(history)
    persist()
    return true
  }

  function updatePaymentStatus(paymentId: number, paymentStatus: string) {
    const payment = ordersStore.payments.find(item => item.payment_id === paymentId)
    if (!payment) return false
    payment.payment_status = paymentStatus
    if (paymentStatus === 'paid' && !payment.paid_at) {
      payment.paid_at = new Date().toISOString()
    }
    const centralPayment = mockPayments.find(item => item.payment_id === paymentId)
    if (centralPayment) Object.assign(centralPayment, payment)
    persist()
    return true
  }

  const dashboard = computed(() => {
    const placedOrders = mockOrders.length
    const customerCount = mockUsers.filter(user => user.role === 'customer').length
    const pendingOrderCount = mockOrders.filter(order =>
      order.order_status === 'placed'
      || order.order_status === 'processing'
    ).length
    const revenue = mockPayments
      .filter(payment => payment.payment_status === 'paid')
      .reduce((sum, payment) => sum + payment.amount, 0)
    const lowStockCount = catalogStore.products.filter(isLowStock).length
    const salesByProduct = mockOrderItems.reduce<Record<number, number>>((totals, item) => {
      totals[item.product_id] = (totals[item.product_id] ?? 0) + item.quantity
      return totals
    }, {})
    const bestSellingProducts = catalogStore.products
      .map(product => ({
        product,
        quantitySold: salesByProduct[product.product_id] ?? 0
      }))
      .filter(item => item.quantitySold > 0)
      .sort((a, b) => b.quantitySold - a.quantitySold)
      .slice(0, 5)
    const recentOrders = [...mockOrders]
      .sort((a, b) => b.placed_at.localeCompare(a.placed_at))
      .slice(0, 5)
    const recentInventoryMovements = [...mockInventoryMovements]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, 5)
    const statusOverview = mockOrders.reduce<Record<string, number>>((totals, order) => {
      totals[order.order_status] = (totals[order.order_status] ?? 0) + 1
      return totals
    }, {})
    const lowStockProducts = catalogStore.products
      .filter(isLowStock)
      .sort((a, b) => a.stock_quantity - b.stock_quantity)
      .slice(0, 5)
    return {
      placedOrders,
      customerCount,
      pendingOrderCount,
      revenue,
      lowStockCount,
      categoryCount: mockCategories.length,
      productCount: catalogStore.products.length,
      outOfStockCount: catalogStore.products.filter(product =>
        isOutOfStock(product)
      ).length,
      bestSellingProducts,
      recentOrders,
      recentInventoryMovements,
      statusOverview,
      lowStockProducts
    }
  })

  return {
    inventoryMovements,
    payments,
    customers,
    orders,
    orderItems,
    orderAddresses,
    loading,
    error,
    dashboard,
    loadAdminRecords,
    upsertProduct,
    upsertCategory,
    recordInventoryMovement,
    updateOrderStatus,
    updatePaymentStatus
  }
})
