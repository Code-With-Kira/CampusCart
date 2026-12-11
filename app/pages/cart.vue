<script setup lang="ts">
import { Minus, Plus, Trash2 } from '@lucide/vue'
import AppBreadcrumb from '~/components/shared/navigation/AppBreadcrumb.vue'
import LoadingSpinner from '~/components/shared/feedback/LoadingSpinner.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import { formatCurrency } from '~/utils/currency'

definePageMeta({ layout: 'customer' })

const cartStore = useCartStore()
const catalogStore = useCatalogStore()

await catalogStore.loadCatalog()

onMounted(() => {
  cartStore.loadCart()
})

function catalogPresentation(productId: number) {
  return catalogStore.getPresentation(productId)
}

function decreaseItem(productId: number, quantity: number) {
  cartStore.updateQuantity(productId, quantity - 1)
}

function increaseItem(productId: number, quantity: number) {
  cartStore.updateQuantity(productId, quantity + 1)
}

useHead({
  title: 'Shopping Cart'
})
</script>

<template>
  <div class="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <AppBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Shopping cart' }]" />
    <h1 class="mt-6 text-[32px] font-bold">Shopping cart</h1>

    <LoadingSpinner v-if="cartStore.loading" label="Loading your cart" class="mt-8" />

    <EmptyState
      v-else-if="cartStore.items.length === 0"
      title="Your cart is currently empty"
      description="Browse CampusCart for school supplies, technology, campus gear, and study references."
    >
      <NuxtLink to="/products"><BaseButton variant="primary">Browse products</BaseButton></NuxtLink>
    </EmptyState>

    <AppAlert v-else-if="cartStore.error" tone="error" title="Cart could not be updated" dismissible @dismiss="cartStore.error = ''">
      {{ cartStore.error }}
    </AppAlert>

    <div v-if="!cartStore.loading && cartStore.items.length" class="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
      <section class="grid gap-3">
        <article
          v-for="line in cartStore.items"
          :key="line.cart_item_id"
          class="grid grid-cols-[88px_1fr] gap-4 rounded-campus-lg border border-campus-border bg-campus-surface p-3 sm:grid-cols-[112px_1fr_auto]"
        >
          <NuxtLink :to="`/products/${line.product_id}`" class="overflow-hidden rounded-campus-md bg-campus-surface-subtle">
            <img
              :src="catalogPresentation(line.product_id)?.image_url"
              :alt="line.product.product_name"
              class="h-24 w-full object-cover sm:h-28"
            >
          </NuxtLink>
          <div class="min-w-0">
            <NuxtLink :to="`/products/${line.product_id}`" class="font-bold leading-6 text-campus-text-primary hover:text-brand-emerald">
              {{ line.product.product_name }}
            </NuxtLink>
            <p class="mt-1 text-[13px] text-campus-text-muted">{{ line.product.sku }}</p>
            <p class="mt-2 text-[16px] font-bold text-brand-emerald">{{ formatCurrency(line.product.price) }}</p>
            <div class="mt-3 flex h-11 w-fit items-center rounded-campus-md border border-campus-border">
              <button
                type="button"
                class="flex h-11 w-11 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="line.quantity <= 1"
                :aria-label="`Decrease ${line.product.product_name} quantity`"
                @click="decreaseItem(line.product_id, line.quantity)"
              >
                <Minus :size="17" aria-hidden="true" />
              </button>
              <span class="flex h-11 w-12 items-center justify-center border-x border-campus-border text-[14px] font-bold" :aria-label="`${line.quantity} in cart`">
                {{ line.quantity }}
              </span>
              <button
                type="button"
                class="flex h-11 w-11 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="line.quantity >= line.product.stock_quantity"
                :aria-label="`Increase ${line.product.product_name} quantity`"
                @click="increaseItem(line.product_id, line.quantity)"
              >
                <Plus :size="17" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div class="col-span-2 flex items-end justify-between border-t border-campus-border pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
            <p class="text-[18px] font-bold">{{ formatCurrency(line.product.price * line.quantity) }}</p>
            <button
              type="button"
              class="flex h-11 items-center gap-2 rounded-campus-md px-2 text-[13px] font-semibold text-campus-error hover:bg-campus-error-subtle"
              :aria-label="`Remove ${line.product.product_name} from cart`"
              @click="cartStore.removeItem(line.product_id)"
            >
              <Trash2 :size="17" aria-hidden="true" />
              Remove
            </button>
          </div>
        </article>

        <button type="button" class="min-h-11 w-fit rounded-campus-md px-2 text-[13px] font-bold text-campus-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" @click="cartStore.clearCart()">
          Clear cart
        </button>
      </section>

      <aside class="h-fit rounded-campus-lg border border-campus-border bg-campus-surface p-5 lg:sticky lg:top-24">
        <h2 class="text-[20px] font-bold">Order summary</h2>
        <dl class="mt-5 grid gap-3 text-[14px]">
          <div class="flex justify-between gap-4">
            <dt class="text-campus-text-muted">Subtotal</dt>
            <dd class="font-bold">{{ formatCurrency(cartStore.snapshot.subtotal) }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-campus-text-muted">Shipping</dt>
            <dd class="font-bold">{{ formatCurrency(cartStore.snapshot.shipping_fee) }}</dd>
          </div>
          <div class="border-t border-campus-border pt-4">
            <div class="flex justify-between gap-4 text-[18px]">
              <dt class="font-bold">Total</dt>
              <dd class="font-bold text-brand-emerald">{{ formatCurrency(cartStore.snapshot.total_amount) }}</dd>
            </div>
          </div>
        </dl>
        <NuxtLink to="/checkout">
          <BaseButton size="lg" class="mt-6 w-full">Proceed to checkout</BaseButton>
        </NuxtLink>
        <NuxtLink to="/products" class="mt-3 block text-center text-[13px] font-bold text-brand-emerald">
          Continue shopping
        </NuxtLink>
        <p class="mt-4 text-[12px] leading-5 text-campus-text-muted">
          Checkout is a frontend demonstration. No real payment is processed.
        </p>
      </aside>
    </div>
  </div>
</template>
