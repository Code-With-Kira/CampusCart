<script setup lang="ts">
import { ShoppingCart } from '@lucide/vue'
import type { CatalogProductPresentation } from '~/types/commerce'
import { isProductAvailable } from '~/utils/inventory'
import { formatCurrency } from '~/utils/currency'

const props = defineProps<{ item: CatalogProductPresentation }>()
const emit = defineEmits<{ add: [productId: number] }>()

const canAdd = computed(() =>
  isProductAvailable(props.item.product)
)
</script>

<template>
  <article class="group overflow-hidden rounded-campus-lg border border-campus-border bg-campus-surface shadow-campus-sm transition-shadow hover:shadow-campus-md">
    <NuxtLink :to="`/products/${item.product.product_id}`" class="block">
      <div class="aspect-4/3 overflow-hidden bg-campus-surface-subtle">
        <img
          :src="item.image_url"
          :alt="item.product.product_name"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        >
      </div>
    </NuxtLink>
    <div class="p-4">
      <p class="mb-2 text-[12px] font-semibold uppercase tracking-wide text-campus-text-muted">
        {{ item.product.sku }}
      </p>
      <NuxtLink :to="`/products/${item.product.product_id}`" class="line-clamp-2 text-[16px] font-bold leading-6 text-campus-text-primary hover:text-brand-emerald">
        {{ item.product.product_name }}
      </NuxtLink>
      <div class="mt-3 flex items-end justify-between gap-3">
        <div>
          <p class="text-[18px] font-bold text-brand-emerald">{{ formatCurrency(item.product.price) }}</p>
          <p class="mt-1 text-[12px]" :class="canAdd ? 'text-campus-success' : 'text-campus-error'">
            {{ canAdd ? `${item.product.stock_quantity} in stock` : 'Out of stock' }}
          </p>
        </div>
        <button
          type="button"
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-campus-md border border-brand-emerald text-brand-emerald hover:bg-brand-emerald hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!canAdd"
          :aria-label="`Add ${item.product.product_name} to cart`"
          @click="emit('add', item.product.product_id)"
        >
          <ShoppingCart :size="19" aria-hidden="true" />
        </button>
      </div>
    </div>
  </article>
</template>
