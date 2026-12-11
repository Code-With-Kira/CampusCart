<script setup lang="ts">
import { Minus, Plus, ShoppingCart } from '@lucide/vue'
import AppBreadcrumb from '~/components/shared/navigation/AppBreadcrumb.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import AppSkeleton from '~/components/shared/feedback/AppSkeleton.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import ProductCard from '~/components/customer/products/ProductCard.vue'
import { formatCurrency } from '~/utils/currency'
import { isProductAvailable } from '~/utils/inventory'

definePageMeta({ layout: 'customer' })

const route = useRoute()
const catalogStore = useCatalogStore()
const cartStore = useCartStore()
const quantity = ref(1)
const notice = ref('')
const ready = ref(false)

onMounted(async () => {
  await catalogStore.loadCatalog()
  ready.value = true
})

const productId = Number(route.params.id)
const presentation = computed(() => catalogStore.getPresentation(productId))
const product = computed(() => presentation.value?.product ?? null)

const relatedProducts = computed(() =>
  presentation.value
    ? catalogStore.presentations
      .filter(item =>
        item.product.category_id === presentation.value?.product.category_id
        && item.product.product_id !== productId
      )
      .slice(0, 4)
    : []
)

const canAdd = computed(() =>
  product.value
  && isProductAvailable(product.value)
)

watch(quantity, (value) => {
  if (!product.value) return
  if (!Number.isInteger(value) || value < 1) quantity.value = 1
  else if (value > product.value.stock_quantity) quantity.value = product.value.stock_quantity
})

function decreaseQuantity() {
  if (quantity.value > 1) quantity.value -= 1
}

function increaseQuantity() {
  if (product.value && quantity.value < product.value.stock_quantity) quantity.value += 1
}

function addToCart() {
  if (!product.value) return
  if (cartStore.addItem(product.value.product_id, quantity.value)) {
    notice.value = `${quantity.value} ${product.value.product_name} added to cart.`
  } else {
    notice.value = cartStore.error
  }
}

useHead(() => ({
  title: product.value?.product_name ?? 'Product'
}))
</script>

<template>
  <div class="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <AppBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: product?.product_name ?? 'Product' }]" />

    <AppSkeleton v-if="!ready" variant="card" label="Loading product" class="mt-6" />

    <EmptyState
      v-else-if="!product"
      title="Product unavailable"
      description="This product could not be found in the CampusCart catalog."
    >
      <NuxtLink to="/products"><BaseButton variant="secondary">Browse products</BaseButton></NuxtLink>
    </EmptyState>

    <template v-else>
      <div class="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.8fr)]">
        <div class="overflow-hidden rounded-campus-xl border border-campus-border bg-campus-surface p-3 sm:p-5">
          <div class="aspect-4/3 overflow-hidden rounded-campus-lg bg-campus-surface-subtle">
            <img :src="presentation?.image_url" :alt="product.product_name" class="h-full w-full object-cover">
          </div>
        </div>

        <section>
          <p class="text-[12px] font-bold uppercase tracking-[0.12em] text-campus-text-muted">{{ product.sku }}</p>
          <h1 class="mt-3 text-[32px] font-bold leading-tight sm:text-[40px]">{{ product.product_name }}</h1>
          <p class="mt-4 text-[26px] font-bold text-brand-emerald">{{ formatCurrency(product.price) }}</p>
          <p class="mt-4 text-[14px] leading-7 text-campus-text-secondary">{{ product.description }}</p>

          <div class="mt-5 flex items-center gap-2" :class="canAdd ? 'text-campus-success' : 'text-campus-error'">
            <span class="h-2 w-2 rounded-campus-full" :class="canAdd ? 'bg-campus-success' : 'bg-campus-error'" aria-hidden="true" />
            <span class="text-[13px] font-bold">
              {{ canAdd ? `${product.stock_quantity} available` : 'Out of stock' }}
            </span>
          </div>

          <div class="mt-6 flex flex-col gap-3 sm:flex-row">
            <div class="flex h-12 items-center rounded-campus-md border border-campus-border bg-campus-surface">
              <button
                type="button"
                class="flex h-12 w-12 items-center justify-center text-campus-text-secondary disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="quantity <= 1"
                aria-label="Decrease quantity"
                @click="decreaseQuantity"
              >
                <Minus :size="18" aria-hidden="true" />
              </button>
              <input
                v-model.number="quantity"
                type="number"
                min="1"
                :max="product.stock_quantity"
                class="h-11 w-14 border-x border-campus-border text-center text-[14px] font-bold text-campus-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info"
                aria-label="Quantity"
              >
              <button
                type="button"
                class="flex h-12 w-12 items-center justify-center text-campus-text-secondary disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="quantity >= product.stock_quantity"
                aria-label="Increase quantity"
                @click="increaseQuantity"
              >
                <Plus :size="18" aria-hidden="true" />
              </button>
            </div>
            <BaseButton size="lg" :disabled="!canAdd" class="sm:flex-1" @click="addToCart">
              <ShoppingCart :size="18" aria-hidden="true" />
              Add to cart
            </BaseButton>
          </div>

          <AppAlert v-if="notice" tone="info" title="Cart update" dismissible @dismiss="notice = ''">
            {{ notice }}
          </AppAlert>
        </section>
      </div>

      <section v-if="relatedProducts.length" class="mt-12">
        <h2 class="text-[24px] font-bold">Related products</h2>
        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            v-for="item in relatedProducts"
            :key="item.product.product_id"
            :item="item"
            @add="cartStore.addItem($event, 1)"
          />
        </div>
      </section>
    </template>
  </div>
</template>
