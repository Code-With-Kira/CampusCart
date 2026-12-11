import { defineStore } from 'pinia'
import { mockApi } from '~/services/mockApi'
import { mockRepositories } from '~/services/mockRepositories'
import type { CartLine } from '~/types/commerce'
import type { CartItem } from '~/types/entities'
import { calculateCartSnapshot } from '~/utils/cart'
import { isProductAvailable } from '~/utils/inventory'
import { readStoredValue, writeStoredValue } from '~/utils/storage'

const CART_STORAGE_KEY = 'campuscart.cart.v1'
const mockCarts = mockRepositories.cart.carts()
const mockCartItems = mockRepositories.cart.items()
type SavedCarts = Record<string, CartLine[]>

export const useCartStore = defineStore('cart', () => {
  const catalogStore = useCatalogStore()
  const authStore = useAuthStore()
  const items = ref<CartLine[]>([])
  const loading = ref(false)
  const error = ref('')

  const snapshot = computed(() => calculateCartSnapshot(items.value, 0))
  const itemCount = computed(() =>
    items.value.reduce((count, item) => count + item.quantity, 0)
  )

  function activeUserId() {
    return authStore.user?.user_id ?? 1
  }

  function activeCartKey() {
    return authStore.user ? String(authStore.user.user_id) : 'guest'
  }

  function readSavedCarts(): SavedCarts {
    const stored = readStoredValue(CART_STORAGE_KEY)
    if (!stored || typeof stored !== 'object') return {}
    const data = stored as {
      cartsByUserId?: unknown
      userId?: unknown
      items?: unknown
    }

    if (data.cartsByUserId && typeof data.cartsByUserId === 'object') {
      return Object.fromEntries(
        Object.entries(data.cartsByUserId).filter((entry): entry is [string, CartLine[]] =>
          Array.isArray(entry[1])
        )
      )
    }

    if (Array.isArray(data.items)) {
      return { [String(typeof data.userId === 'number' ? data.userId : 1)]: data.items as CartLine[] }
    }
    return {}
  }

  function nextCartItemId() {
    const savedIds = Object.values(readSavedCarts())
      .flat()
      .map(item => item.cart_item_id)
      .filter(id => Number.isInteger(id) && id > 0)
    return Math.max(
      0,
      ...mockCartItems.map(item => item.cart_item_id),
      ...savedIds,
      ...items.value.map(item => item.cart_item_id)
    ) + 1
  }

  function syncMockCart() {
    if (!authStore.user) return
    const userId = activeUserId()
    const cart = mockCarts.find(item => item.user_id === userId)
    const otherSavedIds = Object.entries(readSavedCarts())
      .filter(([ownerId]) => ownerId !== String(userId))
      .flatMap(([, savedItems]) => savedItems.map(item => item.cart_item_id))
    const usedIds = new Set([
      ...mockCartItems
        .filter(item => item.cart_id !== cart?.cart_id)
        .map(item => item.cart_item_id),
      ...otherSavedIds
    ])
    const now = new Date().toISOString()

    const synchronizedItems: CartItem[] = items.value.map((item) => {
      let cartItemId = item.cart_item_id
      if (!Number.isInteger(cartItemId) || cartItemId < 1 || usedIds.has(cartItemId)) {
        cartItemId = nextCartItemId()
      }
      usedIds.add(cartItemId)
      item.cart_item_id = cartItemId
      const previous = mockCartItems.find(existing =>
        existing.cart_id === cart?.cart_id
        && existing.product_id === item.product_id
      )
      return {
        cart_item_id: cartItemId,
        cart_id: cart?.cart_id ?? 0,
        product_id: item.product_id,
        quantity: item.quantity,
        created_at: previous?.created_at ?? now,
        updated_at: now
      }
    })

    if (!cart) return
    cart.updated_at = now
    mockCartItems.splice(
      0,
      mockCartItems.length,
      ...mockCartItems
        .filter(item => item.cart_id !== cart.cart_id)
        .map(item => ({ ...item })),
      ...synchronizedItems
    )
  }

  function persist() {
    syncMockCart()
    const carts = readSavedCarts()
    carts[activeCartKey()] = items.value.map(item => ({
      cart_item_id: item.cart_item_id,
      product_id: item.product_id,
      product: item.product,
      quantity: item.quantity
    }))
    writeStoredValue(CART_STORAGE_KEY, { cartsByUserId: carts })
  }

  function restore() {
    const savedItems = readSavedCarts()[activeCartKey()]
    if (!savedItems) return false

    items.value = savedItems.flatMap((entry) => {
      if (!entry || typeof entry !== 'object') return []
      const line = entry as Partial<CartLine>
      if (typeof line.product_id !== 'number' || typeof line.quantity !== 'number') return []
      const product = catalogStore.products.find(item => item.product_id === line.product_id)
      if (!product || line.quantity < 1) return []
      const quantity = Math.min(line.quantity, product.stock_quantity)
      if (quantity < 1) return []
      return [{
        cart_item_id: Number.isInteger(line.cart_item_id) && (line.cart_item_id ?? 0) > 0
          ? line.cart_item_id!
          : nextCartItemId(),
        product_id: line.product_id,
        product,
        quantity
      }]
    })
    return true
  }

  async function loadCart() {
    if (!import.meta.client) return
    loading.value = true
    error.value = ''
    try {
      const restored = restore()
      if (!restored) {
        items.value = []
        if (authStore.user) items.value = await mockApi.getCart(activeUserId())
      }
    } catch {
      error.value = 'Your cart could not be loaded.'
    } finally {
      loading.value = false
    }
  }

  function addItem(productId: number, quantity = 1) {
    const product = catalogStore.products.find(item => item.product_id === productId)
    if (!product || !isProductAvailable(product)) {
      error.value = 'This product is currently unavailable.'
      return false
    }
    const existing = items.value.find(item => item.product_id === productId)
    const nextQuantity = existing
      ? existing.quantity + quantity
      : quantity
    if (nextQuantity > product.stock_quantity) {
      error.value = 'The requested quantity exceeds available stock.'
      return false
    }
    if (existing) existing.quantity = nextQuantity
    else {
      items.value.push({
        cart_item_id: nextCartItemId(),
        product_id: productId,
        product,
        quantity
      })
    }
    error.value = ''
    persist()
    return true
  }

  function updateQuantity(productId: number, quantity: number) {
    const existing = items.value.find(item => item.product_id === productId)
    if (!existing) return false
    const product = catalogStore.products.find(item => item.product_id === productId)
    if (!product) return false
    if (!Number.isInteger(quantity) || quantity < 1) {
      removeItem(productId)
      return true
    }
    if (quantity > product.stock_quantity) {
      error.value = 'The requested quantity exceeds available stock.'
      return false
    }
    existing.quantity = quantity
    error.value = ''
    persist()
    return true
  }

  function removeItem(productId: number) {
    items.value = items.value.filter(item => item.product_id !== productId)
    persist()
  }

  function clearCart() {
    items.value = []
    persist()
  }

  watch(() => authStore.user?.user_id, () => {
    items.value = []
    loadCart()
  })

  return {
    items,
    loading,
    error,
    snapshot,
    itemCount,
    loadCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    syncMockCart
  }
})
