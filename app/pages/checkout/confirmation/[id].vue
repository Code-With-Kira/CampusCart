<script setup lang="ts">
import { CheckCircle2 } from '@lucide/vue'
import AppBreadcrumb from '~/components/shared/navigation/AppBreadcrumb.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import { formatCurrency } from '~/utils/currency'

definePageMeta({ layout: 'customer' })

const route = useRoute()
const ordersStore = useOrdersStore()

onMounted(() => {
  ordersStore.loadOrders()
})

const orderId = computed(() => Number(route.params.id))
const details = computed(() => ordersStore.getOrderDetails(orderId.value))

useHead(() => ({
  title: details.value ? `Order ${details.value.order.order_number}` : 'Order confirmation'
}))
</script>

<template>
  <div class="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <AppBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Checkout', to: '/checkout' }, { label: 'Confirmation' }]" />

    <EmptyState
      v-if="!details"
      title="Order not found"
      description="This frontend confirmation could not be matched to an order in the current demonstration."
    >
      <NuxtLink to="/products"><BaseButton variant="primary">Return to products</BaseButton></NuxtLink>
    </EmptyState>

    <section v-else class="mx-auto mt-8 max-w-4xl">
      <div class="rounded-campus-xl border border-campus-border bg-campus-surface p-6 text-center sm:p-8">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-campus-full bg-campus-success-subtle text-campus-success">
          <CheckCircle2 :size="28" aria-hidden="true" />
        </span>
        <p class="mt-4 text-[13px] font-bold uppercase tracking-[0.12em] text-campus-success">Simulated order placed</p>
        <h1 class="mt-2 text-[32px] font-bold">Thank you for your order</h1>
        <p class="mt-2 text-[14px] text-campus-text-muted">
          Order <span class="font-bold text-campus-text-primary">{{ details.order.order_number }}</span>
        </p>
      </div>

      <div class="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div class="grid gap-6">
          <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
            <h2 class="text-[20px] font-bold">Order items</h2>
            <div class="mt-4 grid gap-3">
              <div v-for="item in details.items" :key="item.order_item_id" class="flex items-start justify-between gap-4 border-b border-campus-border pb-3 last:border-0 last:pb-0">
                <div>
                  <p class="text-[14px] font-semibold">{{ item.product_name }}</p>
                  <p class="mt-1 text-[12px] text-campus-text-muted">Quantity {{ item.quantity }}</p>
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
        </div>

        <aside class="h-fit rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <h2 class="text-[20px] font-bold">Payment and total</h2>
          <dl class="mt-5 grid gap-3 text-[14px]">
            <div class="flex justify-between gap-4">
              <dt class="text-campus-text-muted">Payment</dt>
              <dd class="font-bold text-right">Cash on delivery — simulation</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-campus-text-muted">Payment record</dt>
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
          <p class="mt-5 text-[12px] leading-5 text-campus-text-muted">
            This is a frontend demonstration record. No real payment was processed.
          </p>
          <NuxtLink to="/products"><BaseButton size="lg" variant="secondary" class="mt-5 w-full">Continue shopping</BaseButton></NuxtLink>
        </aside>
      </div>
    </section>
  </div>
</template>
