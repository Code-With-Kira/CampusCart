<script setup lang="ts">
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import { formatCurrency } from '~/utils/currency'
import AccountNav from '~/components/customer/account/AccountNav.vue'

definePageMeta({
  middleware: ['auth', 'customer']
})

const route = useRoute()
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

const orderId = computed(() => Number(route.params.id))
const details = computed(() => ordersStore.getOrderDetails(orderId.value))

function statusTone(status: string) {
  if (status === 'completed') return 'success'
  if (status === 'processing' || status === 'shipped') return 'info'
  if (status === 'placed') return 'warning'
  return 'neutral'
}

useHead(() => ({
  title: details.value ? `Order ${details.value.order.order_number}` : 'Order details'
}))
</script>

<template>
  <ClientOnly>
  <div>
    <AccountNav />
    <NuxtLink to="/account/orders" class="text-[13px] font-bold text-brand-emerald">Back to orders</NuxtLink>

    <EmptyState
      v-if="!details"
      title="Order not found"
      description="This order is not available in the authenticated customer's demonstration history."
    >
      <NuxtLink to="/account/orders"><BaseButton variant="secondary">Back to orders</BaseButton></NuxtLink>
    </EmptyState>

    <div v-else>
      <div class="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Order details</p>
          <h1 class="mt-2 text-[32px] font-bold">{{ details.order.order_number }}</h1>
        </div>
        <AppBadge :tone="statusTone(details.order.order_status)">{{ details.order.order_status }}</AppBadge>
      </div>

      <div class="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <div class="grid gap-6">
          <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
            <h2 class="text-[20px] font-bold">Purchased items</h2>
            <div class="mt-4 grid gap-3">
              <div v-for="item in details.items" :key="item.order_item_id" class="flex items-start justify-between gap-4 border-b border-campus-border pb-3 last:border-0 last:pb-0">
                <div>
                  <p class="text-[14px] font-semibold">{{ item.product_name }}</p>
                  <p class="mt-1 text-[12px] text-campus-text-muted">Quantity {{ item.quantity }} · {{ formatCurrency(item.unit_price) }} each</p>
                </div>
                <p class="text-[14px] font-bold">{{ formatCurrency(item.subtotal) }}</p>
              </div>
            </div>
          </section>

          <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
            <h2 class="text-[20px] font-bold">Delivery address snapshot</h2>
            <div v-if="details.address" class="mt-4 text-[14px] leading-6 text-campus-text-secondary">
              <p class="font-bold text-campus-text-primary">{{ details.address.recipient_name }}</p>
              <p>{{ details.address.phone_number }}</p>
              <p>{{ details.address.barangay }}, {{ details.address.city }}</p>
            </div>
          </section>

          <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
            <h2 class="text-[20px] font-bold">Status history</h2>
            <ol v-if="details.history.length" class="mt-4 grid gap-3">
              <li v-for="history in details.history" :key="history.status_history_id" class="border-l-2 border-brand-green pl-4">
                <p class="text-[14px] font-bold">{{ history.status }}</p>
                <p v-if="history.remarks" class="mt-1 text-[13px] text-campus-text-muted">{{ history.remarks }}</p>
              </li>
            </ol>
            <p v-else class="mt-4 text-[13px] text-campus-text-muted">No status history is available.</p>
          </section>
        </div>

        <aside class="h-fit rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Payment and summary</h2>
          <dl class="mt-5 grid gap-3 text-[14px]">
            <div class="flex justify-between gap-4">
              <dt class="text-campus-text-muted">Payment</dt>
              <dd class="font-bold text-right">Cash on delivery — simulation</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-campus-text-muted">Payment status</dt>
              <dd class="font-bold">{{ details.payment?.payment_status ?? 'pending' }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-campus-text-muted">Subtotal</dt>
              <dd class="font-bold">{{ formatCurrency(details.order.subtotal) }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-campus-text-muted">Shipping</dt>
              <dd class="font-bold">{{ formatCurrency(details.order.shipping_fee) }}</dd>
            </div>
            <div class="flex justify-between gap-4 border-t border-campus-border pt-4 text-[18px]">
              <dt class="font-bold">Total</dt>
              <dd class="font-bold text-brand-emerald">{{ formatCurrency(details.order.total_amount) }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </div>
  <template #fallback>
    <div class="min-h-80" aria-hidden="true" />
  </template>
  </ClientOnly>
</template>
