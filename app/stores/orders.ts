import { defineStore } from 'pinia'
import { mockRepositories } from '~/services/mockRepositories'
import type { CheckoutAddress, CheckoutPayment } from '~/types/commerce'
import type {
  InventoryMovement,
  Order,
  OrderAddress,
  OrderItem,
  OrderStatusHistory,
  Payment
} from '~/types/entities'
import { isProductAvailable } from '~/utils/inventory'
import { readStoredValue, writeStoredValue } from '~/utils/storage'

const ORDER_STORAGE_KEY = 'campuscart.orders.v1'
const ADMIN_STORAGE_KEY = 'campuscart.admin.v1'
const mockInventoryMovements = mockRepositories.inventory.movements()
const mockOrderAddresses = mockRepositories.orders.addresses()
const mockOrderItems = mockRepositories.orders.items()
const mockOrders = mockRepositories.orders.orders()
const mockOrderStatusHistory = mockRepositories.orders.history()
const mockPayments = mockRepositories.payments.records()

function mergeById<T extends object>(
  key: keyof T,
  ...sources: T[][]
): T[] {
  const records = new Map<unknown, T>()
  for (const source of sources) {
    for (const record of source) {
      records.set(record[key], { ...records.get(record[key]), ...record })
    }
  }
  return [...records.values()]
}

function replaceRecords<T>(target: T[], records: T[]) {
  target.splice(0, target.length, ...records.map(record => ({ ...record })))
}

export const useOrdersStore = defineStore('orders', () => {
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const catalogStore = useCatalogStore()
  const allOrders = ref<Order[]>(mockOrders.map(order => ({ ...order })))
  const orders = computed(() =>
    authStore.user
      ? allOrders.value.filter(order => order.user_id === authStore.user?.user_id)
      : []
  )
  const orderItems = ref<OrderItem[]>(mockOrderItems.map(item => ({ ...item })))
  const orderAddresses = ref<OrderAddress[]>(mockOrderAddresses.map(item => ({ ...item })))
  const payments = ref<Payment[]>(mockPayments.map(item => ({ ...item })))
  const statusHistory = ref<OrderStatusHistory[]>(mockOrderStatusHistory.map(item => ({ ...item })))
  const inventoryMovements = ref<InventoryMovement[]>(mockInventoryMovements.map(item => ({ ...item })))
  const loading = ref(false)
  const submitting = ref(false)
  const error = ref('')
  const confirmationOrderId = ref<number | null>(null)

  function persist() {
    writeStoredValue(ORDER_STORAGE_KEY, {
      scope: 'shared',
      orders: allOrders.value,
      orderItems: orderItems.value,
      orderAddresses: orderAddresses.value,
      payments: payments.value,
      statusHistory: statusHistory.value,
      inventoryMovements: inventoryMovements.value,
      confirmationOrderId: confirmationOrderId.value
    })
  }

  function restore() {
    const stored = readStoredValue(ORDER_STORAGE_KEY)
    const adminStored = readStoredValue(ADMIN_STORAGE_KEY)
    const data = stored && typeof stored === 'object'
      ? stored as {
          scope?: unknown
          orders?: Order[]
          orderItems?: OrderItem[]
          orderAddresses?: OrderAddress[]
          payments?: Payment[]
          statusHistory?: OrderStatusHistory[]
          inventoryMovements?: InventoryMovement[]
          confirmationOrderId?: number | null
        }
      : null
    const adminData = adminStored && typeof adminStored === 'object'
      ? adminStored as {
          orders?: Order[]
          payments?: Payment[]
          statusHistory?: OrderStatusHistory[]
          inventoryMovements?: InventoryMovement[]
        }
      : null
    const canonical = data?.scope === 'shared'

    allOrders.value = mergeById(
      'order_id',
      mockOrders,
      ...(Array.isArray(data?.orders) ? [data.orders] : []),
      ...(!canonical && Array.isArray(adminData?.orders) ? [adminData.orders] : [])
    ) as Order[]
    orderItems.value = mergeById(
      'order_item_id',
      mockOrderItems,
      ...(Array.isArray(data?.orderItems) ? [data.orderItems] : [])
    ) as OrderItem[]
    orderAddresses.value = mergeById(
      'order_address_id',
      mockOrderAddresses,
      ...(Array.isArray(data?.orderAddresses) ? [data.orderAddresses] : [])
    ) as OrderAddress[]
    payments.value = mergeById(
      'payment_id',
      mockPayments,
      ...(Array.isArray(data?.payments) ? [data.payments] : []),
      ...(!canonical && Array.isArray(adminData?.payments) ? [adminData.payments] : [])
    ) as Payment[]
    statusHistory.value = mergeById(
      'status_history_id',
      mockOrderStatusHistory,
      ...(Array.isArray(data?.statusHistory) ? [data.statusHistory] : []),
      ...(!canonical && Array.isArray(adminData?.statusHistory) ? [adminData.statusHistory] : [])
    ) as OrderStatusHistory[]
    inventoryMovements.value = mergeById(
      'movement_id',
      mockInventoryMovements,
      ...(Array.isArray(data?.inventoryMovements) ? [data.inventoryMovements] : []),
      ...(!canonical && Array.isArray(adminData?.inventoryMovements) ? [adminData.inventoryMovements] : [])
    ) as InventoryMovement[]

    replaceRecords(mockOrders, allOrders.value)
    replaceRecords(mockOrderItems, orderItems.value)
    replaceRecords(mockOrderAddresses, orderAddresses.value)
    replaceRecords(mockPayments, payments.value)
    replaceRecords(mockOrderStatusHistory, statusHistory.value)
    replaceRecords(mockInventoryMovements, inventoryMovements.value)

    if (typeof data?.confirmationOrderId === 'number') {
      confirmationOrderId.value = data.confirmationOrderId
    }

    if (import.meta.client && !canonical && (stored || adminStored)) persist()
  }

  async function loadOrders() {
    loading.value = true
    error.value = ''
    await new Promise(resolve => setTimeout(resolve, 180))
    try {
      restore()
    } catch {
      error.value = 'Your order history could not be loaded.'
    } finally {
      loading.value = false
    }
  }

  function getOrderDetails(orderId: number) {
    const order = allOrders.value.find(item => item.order_id === orderId) ?? null
    const userId = authStore.user?.user_id
    if (!order || userId === undefined || order.user_id !== userId) return null
    return {
      order,
      items: orderItems.value.filter(item => item.order_id === orderId),
      address: orderAddresses.value.find(item => item.order_id === orderId) ?? null,
      payment: payments.value.find(item => item.order_id === orderId) ?? null,
      history: statusHistory.value
        .filter(item => item.order_id === orderId)
        .sort((a, b) => a.created_at.localeCompare(b.created_at))
    }
  }

  async function createOrder(
    address: CheckoutAddress,
    payment: CheckoutPayment
  ) {
    if (submitting.value) return null
    restore()
    if (!address.recipient_name.trim() || !address.phone_number.trim() || !address.barangay.trim() || !address.city.trim()) {
      error.value = 'Complete the delivery address before placing the simulated order.'
      return null
    }
    if (!payment.payment_method.trim()) {
      error.value = 'Select a payment demonstration before placing the order.'
      return null
    }
    if (cartStore.items.length === 0) {
      error.value = 'Your cart is empty.'
      return null
    }

    submitting.value = true
    error.value = ''
    await new Promise(resolve => setTimeout(resolve, 350))

    const snapshot = cartStore.snapshot
    const userId = authStore.user?.user_id ?? 1
    const now = new Date().toISOString()
    const orderId = Math.max(0, ...mockOrders.map(order => order.order_id), ...allOrders.value.map(order => order.order_id)) + 1
    const dateCode = now.slice(0, 10).replaceAll('-', '')
    const orderNumber = `CC-${dateCode}-${String(orderId).padStart(4, '0')}`

    const order: Order = {
      order_id: orderId,
      user_id: userId,
      order_number: orderNumber,
      subtotal: snapshot.subtotal,
      shipping_fee: snapshot.shipping_fee,
      total_amount: snapshot.total_amount,
      order_status: 'placed',
      placed_at: now,
      created_at: now,
      updated_at: now
    }

    const newOrderItems: OrderItem[] = snapshot.items.map((line, index) => ({
      order_item_id: Math.max(0, ...mockOrderItems.map(item => item.order_item_id), ...orderItems.value.map(item => item.order_item_id)) + index + 1,
      order_id: orderId,
      product_id: line.product_id,
      product_name: line.product.product_name,
      quantity: line.quantity,
      unit_price: line.product.price,
      subtotal: line.product.price * line.quantity
    }))

    const orderAddress: OrderAddress = {
      order_address_id: Math.max(0, ...mockOrderAddresses.map(item => item.order_address_id), ...orderAddresses.value.map(item => item.order_address_id)) + 1,
      order_id: orderId,
      recipient_name: address.recipient_name.trim(),
      phone_number: address.phone_number.trim(),
      barangay: address.barangay.trim(),
      city: address.city.trim()
    }

    const paymentRecord: Payment = {
      payment_id: Math.max(0, ...mockPayments.map(item => item.payment_id), ...payments.value.map(item => item.payment_id)) + 1,
      order_id: orderId,
      payment_method: payment.payment_method,
      payment_status: 'pending',
      amount: snapshot.total_amount,
      payment_reference: payment.payment_reference || `SIM-${String(orderId).padStart(6, '0')}`,
      paid_at: '',
      created_at: now
    }

    const changedBy = authStore.user?.role === 'administrator'
      ? authStore.user.user_id
      : 3
    const history: OrderStatusHistory = {
      status_history_id: Math.max(0, ...mockOrderStatusHistory.map(item => item.status_history_id), ...statusHistory.value.map(item => item.status_history_id)) + 1,
      order_id: orderId,
      changed_by: changedBy,
      status: 'placed',
      remarks: 'Frontend demonstration order created.',
      created_at: now
    }

    const quantitiesByProduct = new Map<number, number>()
    for (const line of snapshot.items) {
      quantitiesByProduct.set(
        line.product_id,
        (quantitiesByProduct.get(line.product_id) ?? 0) + line.quantity
      )
    }
    for (const [productId, quantity] of quantitiesByProduct) {
      const product = catalogStore.products.find(item => item.product_id === productId)
      if (!product || !isProductAvailable(product) || product.stock_quantity < quantity) {
        submitting.value = false
        error.value = 'One or more cart items no longer have enough stock.'
        return null
      }
    }

    const movements = [...quantitiesByProduct.entries()].map(([productId, quantity], index) => ({
      movement_id: Math.max(0, ...inventoryMovements.value.map(item => item.movement_id)) + index + 1,
      product_id: productId,
      order_id: orderId,
      created_by: changedBy,
      movement_type: 'sale',
      quantity_change: -quantity,
      notes: `Quantity reserved for frontend demonstration order ${orderNumber}.`,
      created_at: now
    } satisfies InventoryMovement))
    const appliedStockChanges: Array<{ productId: number; quantity: number }> = []
    for (const [productId, quantity] of quantitiesByProduct) {
      if (!catalogStore.updateStock(productId, -quantity)) {
        for (const applied of appliedStockChanges.reverse()) {
          catalogStore.updateStock(applied.productId, applied.quantity)
        }
        submitting.value = false
        error.value = 'The order could not be completed because stock changed.'
        return null
      }
      appliedStockChanges.push({ productId, quantity })
    }

    mockOrders.push(order)
    mockOrderItems.push(...newOrderItems)
    mockOrderAddresses.push(orderAddress)
    mockPayments.push(paymentRecord)
    mockOrderStatusHistory.push(history)
    mockInventoryMovements.push(...movements)

    allOrders.value.push(order)
    orderItems.value.push(...newOrderItems)
    orderAddresses.value.push(orderAddress)
    payments.value.push(paymentRecord)
    statusHistory.value.push(history)
    inventoryMovements.value.push(...movements)
    confirmationOrderId.value = orderId

    cartStore.clearCart()
    cartStore.syncMockCart()
    persist()
    submitting.value = false
    return getOrderDetails(orderId)
  }

  watch(() => authStore.user?.user_id, restore)

  return {
    allOrders,
    orders,
    orderItems,
    orderAddresses,
    payments,
    statusHistory,
    inventoryMovements,
    loading,
    submitting,
    error,
    confirmationOrderId,
    persist,
    restore,
    loadOrders,
    getOrderDetails,
    createOrder
  }
})
