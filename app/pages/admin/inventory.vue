<script setup lang="ts">
import { Pencil, Search } from '@lucide/vue'
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import AppPagination from '~/components/shared/navigation/AppPagination.vue'
import type { Product } from '~/types/entities'
import { isLowStock, isOutOfStock } from '~/utils/inventory'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const catalogStore = useCatalogStore()
const adminStore = useAdminStore()
const route = useRoute()
const search = ref('')
const filter = ref(route.query.stock === 'out' ? 'out' : route.query.stock === 'low' ? 'low' : '')
const page = ref(1)
const pageSize = 50
const adjustOpen = ref(false)
const selected = ref<Product | null>(null)
const targetStock = ref(0)
const message = ref('')
const error = ref('')
const ready = ref(false)

onMounted(async () => {
  await catalogStore.loadCatalog()
  await adminStore.loadAdminRecords()
  ready.value = true
})

const filteredProducts = computed(() => {
  if (!ready.value) return []
  const term = search.value.trim().toLowerCase()
  let products = catalogStore.products
  if (term) {
    products = products.filter(product =>
      product.product_name.toLowerCase().includes(term)
      || product.sku.toLowerCase().includes(term)
    )
  }
  if (filter.value === 'low') {
    products = products.filter(isLowStock)
  } else if (filter.value === 'out') {
    products = products.filter(isOutOfStock)
  }
  return products
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredProducts.value.length / pageSize))
)

const paginatedProducts = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredProducts.value.slice(start, start + pageSize)
})

watch(search, () => { page.value = 1 })
watch(filter, () => { page.value = 1 })

function openAdjust(product: Product) {
  selected.value = product
  targetStock.value = product.stock_quantity
  message.value = ''
  error.value = ''
  adjustOpen.value = true
}

function saveAdjustment() {
  if (!selected.value) return
  if (!Number.isInteger(targetStock.value) || targetStock.value < 0) {
    error.value = 'Enter a non-negative whole-number stock quantity.'
    return
  }
  const change = targetStock.value - selected.value.stock_quantity
  if (change === 0) {
    adjustOpen.value = false
    message.value = 'Stock quantity was unchanged.'
    return
  }
  const success = adminStore.recordInventoryMovement({
    product_id: selected.value.product_id,
    order_id: 0,
    created_by: 3,
    movement_type: 'sale',
    quantity_change: change,
    notes: 'Frontend stock quantity adjustment.'
  })
  if (!success) {
    error.value = 'The stock adjustment could not be completed.'
    return
  }
  message.value = 'Stock quantity and inventory history updated.'
  adjustOpen.value = false
}

useHead({ title: 'Admin Inventory' })
</script>

<template>
  <div>
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Stock management</p>
    <h1 class="mt-2 text-[32px] font-bold">Inventory</h1>

    <AppAlert v-if="message" tone="success" title="Inventory updated" class="mt-6" dismissible @dismiss="message = ''">
      {{ message }}
    </AppAlert>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-4 sm:p-5">
      <div class="grid gap-3 md:grid-cols-[1fr_180px]">
        <div class="relative">
          <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
          <label for="inventory-search" class="sr-only">Search inventory</label>
          <input id="inventory-search" v-model="search" type="search" class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-3 text-[14px]" placeholder="Search product or SKU">
        </div>
        <select v-model="filter" class="h-11 rounded-campus-md border border-campus-border bg-campus-surface px-3 text-[14px]" aria-label="Filter inventory">
          <option value="">All stock</option>
          <option value="low">Low stock</option>
          <option value="out">Out of stock</option>
        </select>
      </div>

      <div class="mt-4 max-w-full overflow-x-auto">
        <p class="mb-3 text-[13px] text-campus-text-muted">
          Showing {{ filteredProducts.length ? (page - 1) * pageSize + 1 : 0 }}–{{ Math.min(page * pageSize, filteredProducts.length) }}
          of {{ filteredProducts.length }} products
        </p>
        <table class="w-full min-w-170 border-collapse text-left text-[13px]">
          <thead>
            <tr class="border-b border-campus-border text-campus-text-muted">
              <th class="py-3 font-semibold">Product</th>
              <th class="py-3 font-semibold">Stock</th>
              <th class="py-3 font-semibold">Status</th>
              <th class="py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in paginatedProducts" :key="product.product_id" class="border-b border-campus-border last:border-0">
              <td class="py-3">
                <p class="font-semibold">{{ product.product_name }}</p>
                <p class="mt-1 text-[12px] text-campus-text-muted">{{ product.sku }}</p>
              </td>
              <td class="py-3 font-bold">{{ product.stock_quantity }}</td>
              <td class="py-3">
                <AppBadge :tone="isOutOfStock(product) ? 'error' : isLowStock(product) ? 'warning' : 'success'">
                  {{ isOutOfStock(product) ? 'Out of stock' : isLowStock(product) ? 'Low stock' : 'In stock' }}
                </AppBadge>
              </td>
              <td class="py-3 text-right">
                <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-campus-md text-brand-emerald hover:bg-campus-surface-subtle" :aria-label="`Adjust ${product.product_name} stock`" @click="openAdjust(product)">
                  <Pencil :size="17" aria-hidden="true" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="totalPages > 1" class="mt-5 flex justify-center">
          <AppPagination v-model:page="page" :total-pages="totalPages" />
        </div>
      </div>
    </section>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-5">
      <h2 class="text-[20px] font-bold">Recent inventory movements</h2>
      <div v-if="adminStore.inventoryMovements.length" class="mt-4 grid gap-3">
        <div v-for="movement in [...adminStore.inventoryMovements].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 10)" :key="`${movement.movement_id}-${movement.order_id}-${movement.created_at}`" class="flex items-center justify-between gap-4 border-b border-campus-border pb-3 last:border-0 last:pb-0">
          <div>
            <p class="text-[14px] font-semibold">{{ catalogStore.products.find(product => product.product_id === movement.product_id)?.product_name ?? `Product ${movement.product_id}` }}</p>
            <p class="mt-1 text-[12px] text-campus-text-muted">{{ movement.notes }}</p>
          </div>
          <p class="shrink-0 text-[14px] font-bold">{{ movement.quantity_change > 0 ? '+' : '' }}{{ movement.quantity_change }}</p>
        </div>
      </div>
      <p v-else class="mt-4 text-[13px] text-campus-text-muted">No inventory movements are available.</p>
    </section>

    <AppModal v-model:open="adjustOpen" title="Adjust stock" :description="selected ? `Update stock for ${selected.product_name}.` : undefined">
      <BaseInput v-model="targetStock" label="Stock quantity" type="number" name="target_stock" required />
      <AppAlert v-if="error" tone="error" title="Adjustment could not be completed" class="mt-4" dismissible @dismiss="error = ''">
        {{ error }}
      </AppAlert>
      <template #footer>
        <BaseButton variant="secondary" @click="adjustOpen = false">Cancel</BaseButton>
        <BaseButton @click="saveAdjustment">Save adjustment</BaseButton>
      </template>
    </AppModal>
  </div>
</template>
