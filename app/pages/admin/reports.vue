<script setup lang="ts">
import { formatCurrency } from '~/utils/currency'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const catalogStore = useCatalogStore()
const adminStore = useAdminStore()
const ready = ref(false)

onMounted(async () => {
  await catalogStore.loadCatalog()
  await adminStore.loadAdminRecords()
  ready.value = true
})
const dashboard = computed(() => adminStore.dashboard)
const inventoryAlertCount = computed(() =>
  dashboard.value.lowStockCount + dashboard.value.outOfStockCount
)

useHead({ title: 'Admin Reports' })
</script>

<template>
  <div>
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Simulated reports</p>
    <h1 class="mt-2 text-[32px] font-bold">Reports</h1>
    <p class="mt-2 text-[14px] text-campus-text-muted">Calculated from existing mock orders, payment records, products, and customer users.</p>

    <template v-if="ready">
    <section class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5"><p class="text-[13px] text-campus-text-muted">Paid sales</p><p class="mt-2 text-[24px] font-bold">{{ formatCurrency(dashboard.revenue) }}</p></article>
      <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5"><p class="text-[13px] text-campus-text-muted">Total orders</p><p class="mt-2 text-[24px] font-bold">{{ dashboard.placedOrders }}</p></article>
      <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5"><p class="text-[13px] text-campus-text-muted">Customers</p><p class="mt-2 text-[24px] font-bold">{{ dashboard.customerCount }}</p></article>
      <article class="rounded-campus-lg border border-campus-border bg-campus-surface p-5"><p class="text-[13px] text-campus-text-muted">Pending orders</p><p class="mt-2 text-[24px] font-bold">{{ dashboard.pendingOrderCount }}</p></article>
    </section>

    <div class="mt-6 grid gap-6 lg:grid-cols-2">
      <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
        <h2 class="text-[20px] font-bold">Best-selling products</h2>
        <div v-if="dashboard.bestSellingProducts.length" class="mt-4 grid gap-3">
          <div v-for="item in dashboard.bestSellingProducts" :key="item.product.product_id" class="flex items-center justify-between gap-3 border-b border-campus-border pb-3 last:border-0 last:pb-0">
            <div class="min-w-0">
              <p class="truncate text-[13px] font-semibold">{{ item.product.product_name }}</p>
              <p class="mt-1 text-[12px] text-campus-text-muted">{{ item.product.sku }}</p>
            </div>
            <p class="shrink-0 text-[13px] font-bold">{{ item.quantitySold }} sold</p>
          </div>
        </div>
        <p v-else class="mt-4 text-[13px] text-campus-text-muted">No product sales are available.</p>
      </section>
      <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
        <h2 class="text-[20px] font-bold">Inventory summary</h2>
        <dl class="mt-4 grid gap-3 text-[14px]">
          <div class="flex justify-between"><dt>Products</dt><dd class="font-bold">{{ dashboard.productCount }}</dd></div>
          <div class="flex justify-between"><dt>Low/out of stock alerts</dt><dd class="font-bold">{{ inventoryAlertCount }}</dd></div>
        </dl>
      </section>
    </div>
    </template>
  </div>
</template>
