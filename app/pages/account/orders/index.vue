<script setup lang="ts">
import { Package } from '@lucide/vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import AccountNav from '~/components/customer/account/AccountNav.vue'
import { formatCurrency } from '~/utils/currency'

definePageMeta({
  middleware: ['auth', 'customer']
})

const ordersStore = useOrdersStore()

onMounted(() => {
  const authStore = useAuthStore()
  authStore.restore()
  if (!authStore.isAuthenticated) {
    navigateTo('/login?redirect=/account/orders')
    return
  }
  ordersStore.loadOrders()
})

function statusTone(status: string) {
  if (status === 'completed') return 'success'
  if (status === 'processing' || status === 'shipped') return 'info'
  if (status === 'placed') return 'warning'
  return 'neutral'
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(value))
}

useHead({ title: 'Order history' })
</script>

<template>
  <ClientOnly>
  <div>
    <AccountNav />
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">My account</p>
    <h1 class="mt-2 text-[32px] font-bold">Order history</h1>

    <div v-if="ordersStore.loading" class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-6 text-[14px] text-campus-text-muted">
      Loading orders...
    </div>

    <EmptyState
      v-else-if="ordersStore.orders.length === 0"
      title="No orders yet"
      description="Your completed and simulated orders will appear here."
    >
      <NuxtLink to="/products"><BaseButton variant="primary">Browse products</BaseButton></NuxtLink>
    </EmptyState>

    <div v-else class="mt-6 grid gap-4">
      <article v-for="order in ordersStore.orders" :key="order.order_id" class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div class="flex items-start gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <Package :size="18" aria-hidden="true" />
            </span>
            <div>
              <p class="text-[14px] font-bold">{{ order.order_number }}</p>
              <p class="mt-1 text-[12px] text-campus-text-muted">{{ formatDate(order.placed_at) }}</p>
            </div>
          </div>
          <AppBadge :tone="statusTone(order.order_status)">{{ order.order_status }}</AppBadge>
        </div>
        <div class="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-campus-border pt-4">
          <div>
            <p class="text-[12px] text-campus-text-muted">Order total</p>
            <p class="mt-1 text-[18px] font-bold text-brand-emerald">{{ formatCurrency(order.total_amount) }}</p>
          </div>
          <NuxtLink :to="`/account/orders/${order.order_id}`">
            <BaseButton variant="secondary" size="sm">View order</BaseButton>
          </NuxtLink>
        </div>
      </article>
    </div>
  </div>
  <template #fallback>
    <div class="min-h-80" aria-hidden="true" />
  </template>
  </ClientOnly>
</template>
