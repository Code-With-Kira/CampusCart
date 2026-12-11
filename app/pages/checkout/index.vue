<script setup lang="ts">
import { ArrowLeft, Check, MapPin, Truck } from '@lucide/vue'
import AppBreadcrumb from '~/components/shared/navigation/AppBreadcrumb.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import { formatCurrency } from '~/utils/currency'

definePageMeta({ layout: 'customer' })

const cartStore = useCartStore()
const accountStore = useAccountStore()
const ordersStore = useOrdersStore()

const selectedAddressId = ref<number | null>(null)
const useCustomAddress = ref(false)
const recipientName = ref('')
const phoneNumber = ref('')
const barangay = ref('')
const city = ref('')
const addressError = ref('')
const invalidCartItems = ref<string[]>([])

onMounted(async () => {
  await cartStore.loadCart()
  accountStore.loadDemoAddresses()
  if (accountStore.addresses[0]) {
    selectedAddressId.value = accountStore.addresses[0].address_id
  }
  validateStock()
})

function validateStock() {
  invalidCartItems.value = cartStore.items
    .filter(line =>
      line.quantity < 1
      || line.quantity > line.product.stock_quantity
      || line.product.status !== 'available'
    )
    .map(line => line.product.product_name)
  return invalidCartItems.value.length === 0
}

const selectedAddress = computed(() =>
  accountStore.addresses.find(address => address.address_id === selectedAddressId.value) ?? null
)

function validateAddress() {
  if (useCustomAddress.value) {
    if (!recipientName.value.trim() || !phoneNumber.value.trim() || !barangay.value.trim() || !city.value.trim()) {
      addressError.value = 'Complete the recipient name, phone number, barangay, and city.'
      return false
    }
  } else if (!selectedAddress.value) {
    addressError.value = 'Select a delivery address.'
    return false
  }
  addressError.value = ''
  return true
}

async function placeOrder() {
  if (ordersStore.submitting) return
  if (!validateStock()) {
    ordersStore.error = 'One or more cart items are unavailable or exceed the current stock.'
    return
  }
  if (!validateAddress()) return

  const address = useCustomAddress.value
    ? {
        recipient_name: recipientName.value,
        phone_number: phoneNumber.value,
        barangay: barangay.value,
        city: city.value
      }
    : {
        recipient_name: selectedAddress.value!.recipient_name,
        phone_number: selectedAddress.value!.phone_number,
        barangay: selectedAddress.value!.barangay,
        city: selectedAddress.value!.city
      }

  const result = await ordersStore.createOrder(address, {
    payment_method: 'cash_on_delivery',
    payment_reference: `SIM-COD-${Date.now()}`
  })

  if (result) {
    await navigateTo(`/checkout/confirmation/${result.order.order_id}`)
  }
}

useHead({
  title: 'Checkout'
})
</script>

<template>
  <div class="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <AppBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]" />
    <div class="mt-6">
      <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Simulated checkout</p>
      <h1 class="mt-2 text-[32px] font-bold">Review and place your order</h1>
    </div>

    <AppAlert v-if="ordersStore.error" tone="error" title="Checkout could not be completed" dismissible @dismiss="ordersStore.error = ''">
      {{ ordersStore.error }}
    </AppAlert>

    <EmptyState
      v-if="cartStore.items.length === 0"
      title="Your cart is empty"
      description="Add at least one available product before starting checkout."
    >
      <NuxtLink to="/products"><BaseButton variant="primary">Browse products</BaseButton></NuxtLink>
    </EmptyState>

    <div v-else class="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
      <form class="grid gap-6" @submit.prevent="placeOrder">
        <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 sm:p-6">
          <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <MapPin :size="18" aria-hidden="true" />
            </span>
            <h2 class="text-[20px] font-bold">Delivery address</h2>
          </div>

          <div v-if="accountStore.addresses.length" class="mt-5 grid gap-3">
            <label
              v-for="address in accountStore.addresses"
              :key="address.address_id"
              class="flex cursor-pointer items-start gap-3 rounded-campus-md border p-4"
              :class="selectedAddressId === address.address_id && !useCustomAddress ? 'border-brand-emerald bg-campus-surface-subtle' : 'border-campus-border bg-campus-surface'"
            >
              <input
                v-model="selectedAddressId"
                type="radio"
                name="delivery-address"
                :value="address.address_id"
                class="mt-1 accent-brand-emerald"
                @change="useCustomAddress = false"
              >
              <span class="min-w-0">
                <span class="block text-[14px] font-bold">{{ address.address_label }} — {{ address.recipient_name }}</span>
                <span class="mt-1 block text-[13px] leading-5 text-campus-text-secondary">{{ address.barangay }}, {{ address.city }}</span>
                <span class="mt-1 block text-[13px] text-campus-text-muted">{{ address.phone_number }}</span>
              </span>
            </label>
          </div>

          <label class="mt-4 flex cursor-pointer items-center gap-3 text-[14px] font-semibold">
            <input v-model="useCustomAddress" type="checkbox" class="h-5 w-5 accent-brand-emerald">
            Enter a different delivery address
          </label>

          <div v-if="useCustomAddress" class="mt-5 grid gap-4 sm:grid-cols-2">
            <BaseInput v-model="recipientName" label="Recipient name" name="recipient_name" required />
            <BaseInput v-model="phoneNumber" label="Phone number" name="phone_number" required />
            <BaseInput v-model="barangay" label="Barangay" name="barangay" required />
            <BaseInput v-model="city" label="City" name="city" required />
          </div>
          <p v-if="addressError" class="mt-4 text-[13px] font-semibold text-campus-error">{{ addressError }}</p>
        </section>

        <section class="rounded-campus-lg border border-campus-border bg-campus-surface p-5 sm:p-6">
          <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
              <Truck :size="18" aria-hidden="true" />
            </span>
            <h2 class="text-[20px] font-bold">Payment demonstration</h2>
          </div>
          <label class="mt-5 flex cursor-pointer items-start gap-3 rounded-campus-md border border-brand-emerald bg-campus-surface-subtle p-4">
            <input type="radio" name="payment" value="cash_on_delivery" checked class="mt-1 accent-brand-emerald">
            <span>
              <span class="block text-[14px] font-bold">Cash on delivery — simulation</span>
              <span class="mt-1 block text-[13px] leading-5 text-campus-text-secondary">
                This creates a frontend payment record only. No real payment is collected or processed.
              </span>
            </span>
          </label>
          <p class="mt-3 text-[12px] text-campus-text-muted">
            Approved documentation does not define additional payment choices or payment statuses.
          </p>
        </section>

        <NuxtLink to="/cart" class="flex w-fit items-center gap-2 text-[13px] font-bold text-brand-emerald">
          <ArrowLeft :size="17" aria-hidden="true" />
          Return to cart
        </NuxtLink>
      </form>

      <aside class="h-fit rounded-campus-lg border border-campus-border bg-campus-surface p-5 lg:sticky lg:top-24">
        <h2 class="text-[20px] font-bold">Order summary</h2>
        <div class="mt-5 grid gap-4">
          <div v-for="line in cartStore.items" :key="line.cart_item_id" class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[14px] font-semibold">{{ line.product.product_name }}</p>
              <p class="mt-1 text-[12px] text-campus-text-muted">Qty {{ line.quantity }}</p>
            </div>
            <p class="text-[14px] font-bold">{{ formatCurrency(line.product.price * line.quantity) }}</p>
          </div>
        </div>
        <dl class="mt-5 grid gap-3 border-t border-campus-border pt-5 text-[14px]">
          <div class="flex justify-between gap-4">
            <dt class="text-campus-text-muted">Subtotal</dt>
            <dd class="font-bold">{{ formatCurrency(cartStore.snapshot.subtotal) }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-campus-text-muted">Shipping</dt>
            <dd class="font-bold">{{ formatCurrency(cartStore.snapshot.shipping_fee) }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-campus-border pt-4 text-[18px]">
            <dt class="font-bold">Total</dt>
            <dd class="font-bold text-brand-emerald">{{ formatCurrency(cartStore.snapshot.total_amount) }}</dd>
          </div>
        </dl>

        <div v-if="invalidCartItems.length" class="mt-5">
          <AppAlert tone="error" title="Cart requires attention">
            Stock changed for: {{ invalidCartItems.join(', ') }}.
          </AppAlert>
        </div>

        <BaseButton
          type="submit"
          size="lg"
          class="mt-6 w-full"
          :loading="ordersStore.submitting"
          :disabled="ordersStore.submitting || invalidCartItems.length > 0"
          @click="placeOrder"
        >
          <Check :size="18" aria-hidden="true" />
          Place simulated order
        </BaseButton>
      </aside>
    </div>
  </div>
</template>
