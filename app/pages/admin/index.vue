<script setup lang="ts">
import { Boxes, Package, UsersRound, WalletCards } from '@lucide/vue'
import AppSkeleton from '~/components/shared/feedback/AppSkeleton.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import { formatCurrency } from '~/utils/currency'

definePageMeta({
  layout: 'admin',
  middleware: ['admin']
})

const authStore = useAuthStore()
const adminStore = useAdminStore()
const catalogStore = useCatalogStore()
const ready = ref(false)

onMounted(async () => {
  await catalogStore.loadCatalog()
  await adminStore.loadAdminRecords()
  ready.value = true
})

const dashboard = computed(() => adminStore.dashboard)
const recentOrders = computed(() => dashboard.value.recentOrders)
const recentInventory = computed(() => [...adminStore.inventoryMovements]
  .sort((a, b) => b.created_at.localeCompare(a.created_at))
  .slice(0, 5)
)

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(value))
}

useHead({ title: 'Administrator Dashboard' })
</script>

<template>
  <div>
    <div>
      <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Administrator dashboard</p>
      <h1 class="mt-2 text-[32px] font-bold">Overview</h1>
      <p class="mt-2 text-[14px] text-campus-text-muted">
        Welcome, {{ authStore.user?.first_name ?? 'Administrator' }}.
      </p>
    </div>

    <AppSkeleton v-if="adminStore.loading" variant="line" :lines="4" label="Loading dashboard" class="mt-6" />
    <AppAlert v-else-if="adminStore.error" tone="error" title="Dashboard could not be loaded" class="mt-6" dismissible @dismiss="adminStore.error = ''">
      {{ adminStore.error }}
    </AppAlert>

    <div v-else-if="ready">
      <section class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Dashboard summary">
        <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 shadow-campus-sm">
          <div class="flex items-center justify-between">
            <span class="text-[13px] font-semibold text-campus-text-muted">Products</span>
            <span class="flex h-10 w-10 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <Package :size="18" aria-hidden="true" />
            </span>
          </div>
          <p class="mt-4 text-[28px] font-bold">{{ dashboard.productCount }}</p>
        </article>
        <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 shadow-campus-sm">
          <div class="flex items-center justify-between">
            <span class="text-[13px] font-semibold text-campus-text-muted">Categories</span>
            <span class="flex h-10 w-10 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <Boxes :size="18" aria-hidden="true" />
            </span>
          </div>
          <p class="mt-4 text-[28px] font-bold">{{ dashboard.categoryCount }}</p>
        </article>
        <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 shadow-campus-sm">
          <div class="flex items-center justify-between">
            <span class="text-[13px] font-semibold text-campus-text-muted">Customers</span>
            <span class="flex h-10 w-10 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <UsersRound :size="18" aria-hidden="true" />
            </span>
          </div>
          <p class="mt-4 text-[28px] font-bold">{{ dashboard.customerCount }}</p>
        </article>
        <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 shadow-campus-sm">
          <div class="flex items-center justify-between">
            <span class="text-[13px] font-semibold text-campus-text-muted">Paid sales</span>
            <span class="flex h-10 w-10 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <WalletCards :size="18" aria-hidden="true" />
            </span>
          </div>
          <p class="mt-4 text-[28px] font-bold">{{ formatCurrency(dashboard.revenue) }}</p>
        </article>
      </section>

      <section class="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Order and inventory summary">
        <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <p class="text-[13px] text-campus-text-muted">Total orders</p>
          <p class="mt-2 text-[24px] font-bold">{{ dashboard.placedOrders }}</p>
        </article>
        <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <p class="text-[13px] text-campus-text-muted">Pending orders</p>
          <p class="mt-2 text-[24px] font-bold">{{ dashboard.pendingOrderCount }}</p>
        </article>
        <NuxtLink to="/admin/inventory?stock=low" class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 transition-colors hover:border-brand-green">
          <p class="text-[13px] text-campus-text-muted">Low stock</p>
          <p class="mt-2 text-[24px] font-bold">{{ dashboard.lowStockCount }}</p>
        </NuxtLink>
        <NuxtLink to="/admin/inventory?stock=out" class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 transition-colors hover:border-campus-error">
          <p class="text-[13px] text-campus-text-muted">Out of stock</p>
          <p class="mt-2 text-[24px] font-bold">{{ dashboard.outOfStockCount }}</p>
        </NuxtLink>
      </section>

      <div class="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section class="min-w-0 rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Recent orders</h2>
          <div v-if="recentOrders.length" class="mt-4 max-w-full overflow-x-auto">
            <table class="w-full min-w-130 border-collapse text-left text-[13px]">
              <thead>
                <tr class="border-b border-campus-border text-campus-text-muted">
                  <th class="py-3 font-semibold">Order</th>
                  <th class="py-3 font-semibold">Date</th>
                  <th class="py-3 font-semibold">Status</th>
                  <th class="py-3 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="order in recentOrders" :key="order.order_id" class="border-b border-campus-border last:border-0">
                  <td class="py-3 font-semibold">{{ order.order_number }}</td>
                  <td class="py-3 text-campus-text-muted">{{ formatDate(order.placed_at) }}</td>
                  <td class="py-3">{{ order.order_status }}</td>
                  <td class="py-3 text-right font-bold">{{ formatCurrency(order.total_amount) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-else class="mt-4 text-[13px] text-campus-text-muted">No orders are available.</p>
        </section>

        <section class="min-w-0 rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Order status</h2>
          <div v-if="Object.keys(dashboard.statusOverview).length" class="mt-4 grid gap-3">
            <div v-for="(count, status) in dashboard.statusOverview" :key="status" class="flex items-center justify-between rounded-campus-md border border-campus-border px-3 py-3">
              <span class="text-[13px] font-semibold">{{ status }}</span>
              <span class="text-[14px] font-bold">{{ count }}</span>
            </div>
          </div>
          <p v-else class="mt-4 text-[13px] text-campus-text-muted">No status records are available.</p>
        </section>
      </div>

      <div class="mt-6 grid min-w-0 gap-6 xl:grid-cols-3">
        <section class="min-w-0 rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Best-selling products</h2>
          <div v-if="dashboard.bestSellingProducts.length" class="mt-4 grid gap-3">
            <div v-for="item in dashboard.bestSellingProducts" :key="item.product.product_id" class="flex items-center justify-between gap-3 border-b border-campus-border pb-3 last:border-0 last:pb-0">
              <div class="min-w-0">
                <p class="truncate text-[13px] font-semibold">{{ item.product.product_name }}</p>
                <p class="mt-1 text-[12px] text-campus-text-muted">{{ item.product.sku }}</p>
              </div>
              <span class="shrink-0 text-[13px] font-bold">{{ item.quantitySold }} sold</span>
            </div>
          </div>
          <p v-else class="mt-4 text-[13px] text-campus-text-muted">No product sales are available.</p>
        </section>

        <section class="min-w-0 rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Low-stock products</h2>
          <div v-if="dashboard.lowStockProducts.length" class="mt-4 grid gap-3">
            <div v-for="product in dashboard.lowStockProducts" :key="product.product_id" class="flex items-center justify-between gap-3 border-b border-campus-border pb-3 last:border-0 last:pb-0">
              <p class="min-w-0 truncate text-[13px] font-semibold">{{ product.product_name }}</p>
              <span class="shrink-0 text-[13px] font-bold text-campus-warning">{{ product.stock_quantity }} left</span>
            </div>
          </div>
          <p v-else class="mt-4 text-[13px] text-campus-text-muted">No low-stock products are currently listed.</p>
        </section>

        <section class="min-w-0 rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Recent inventory movements</h2>
          <div v-if="recentInventory.length" class="mt-4 grid gap-3">
            <div v-for="movement in recentInventory" :key="movement.movement_id" class="border-b border-campus-border pb-3 last:border-0 last:pb-0">
              <p class="text-[13px] font-semibold">{{ catalogStore.products.find(product => product.product_id === movement.product_id)?.product_name ?? `Product ${movement.product_id}` }}</p>
              <p class="mt-1 text-[12px] text-campus-text-muted">{{ movement.quantity_change }} · {{ formatDate(movement.created_at) }}</p>
            </div>
          </div>
          <p v-else class="mt-4 text-[13px] text-campus-text-muted">No inventory movements are available.</p>
        </section>
      </div>
    </div>
  </div>
</template>
