<script setup lang="ts">
import { ArrowRight, Search, ShieldCheck, ShoppingCart, Truck } from '@lucide/vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppSkeleton from '~/components/shared/feedback/AppSkeleton.vue'
import ProductCard from '~/components/customer/products/ProductCard.vue'

definePageMeta({ layout: 'customer' })

const catalogStore = useCatalogStore()
const cartStore = useCartStore()
const search = ref('')

onMounted(() => {
  catalogStore.loadCatalog()
})

const featuredProducts = computed(() =>
  catalogStore.presentations
    .filter(item => item.featured)
    .slice(0, 8)
)

useHead({ title: 'Home' })

function submitSearch() {
  navigateTo({
    path: '/products',
    query: search.value.trim() ? { search: search.value.trim() } : undefined
  })
}

function addToCart(productId: number) {
  cartStore.addItem(productId, 1)
}
</script>

<template>
  <div>
    <section class="bg-brand-emerald text-white">
      <div class="mx-auto grid max-w-360 items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-16">
        <div class="max-w-2xl">
          <p class="mb-4 text-[13px] font-bold uppercase tracking-[0.18em] text-brand-gold">Campus essentials, all in one place</p>
          <h1 class="max-w-xl text-[40px] font-bold leading-[1.08] tracking-tight sm:text-[48px]">
            Your Campus. Your Essentials. One Cart.
          </h1>
          <p class="mt-5 max-w-xl text-[16px] leading-7 text-white/80">
            Find practical supplies, technology, campus gear, and study references for the semester.
          </p>
          <form class="mt-8 flex max-w-xl flex-col gap-2 sm:flex-row" role="search" @submit.prevent="submitSearch">
            <div class="relative flex-1">
              <Search :size="18" class="absolute left-4 top-3.5 text-campus-text-muted" aria-hidden="true" />
              <label for="homepage-search" class="sr-only">Search products</label>
              <input
                id="homepage-search"
                v-model="search"
                type="search"
                class="h-12 w-full rounded-campus-md border-0 bg-white pl-11 pr-4 text-[14px] text-campus-text-primary focus:outline-none focus:ring-2 focus:ring-brand-gold"
                placeholder="Search notebooks, cables, bags..."
              >
            </div>
            <BaseButton type="submit" size="lg" variant="secondary">Search</BaseButton>
          </form>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div v-for="item in featuredProducts.slice(0, 4)" :key="item.product.product_id" class="overflow-hidden rounded-campus-xl border border-white/10 bg-white/5">
            <NuxtLink :to="`/products/${item.product.product_id}`" class="block">
              <img :src="item.image_url" :alt="item.product.product_name" class="aspect-square w-full object-cover">
              <div class="p-3">
                <p class="line-clamp-2 text-[13px] font-semibold">{{ item.product.product_name }}</p>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section id="categories" class="mx-auto max-w-360 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Browse by category</p>
          <h2 class="mt-2 text-[24px] font-bold text-campus-text-primary">Find what you need</h2>
        </div>
        <NuxtLink to="/products" class="hidden items-center gap-2 text-[14px] font-bold text-brand-emerald sm:flex">
          View all <ArrowRight :size="17" aria-hidden="true" />
        </NuxtLink>
      </div>
      <div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <NuxtLink
          v-for="category in catalogStore.categories"
          :key="category.category_id"
          :to="`/products?category=${category.category_id}`"
          class="rounded-campus-lg border border-campus-border bg-campus-surface p-4 text-center transition-shadow hover:shadow-campus-md"
        >
          <span class="mx-auto flex h-11 w-11 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-[16px] font-bold text-brand-emerald">
            {{ category.category_name.charAt(0) }}
          </span>
          <span class="mt-3 block text-[13px] font-bold leading-5">{{ category.category_name }}</span>
        </NuxtLink>
      </div>
    </section>

    <section class="border-y border-campus-border bg-campus-surface">
      <div class="mx-auto grid max-w-360 gap-4 px-4 py-5 sm:px-6 md:grid-cols-3 lg:px-8">
        <div class="flex items-center gap-3">
          <Truck :size="22" class="text-brand-emerald" aria-hidden="true" />
          <div><p class="text-[14px] font-bold">Campus-ready shopping</p><p class="text-[12px] text-campus-text-muted">Convenient pickup and delivery details</p></div>
        </div>
        <div class="flex items-center gap-3">
          <ShieldCheck :size="22" class="text-brand-emerald" aria-hidden="true" />
          <div><p class="text-[14px] font-bold">Clear order information</p><p class="text-[12px] text-campus-text-muted">Track items and demonstration status</p></div>
        </div>
        <div class="flex items-center gap-3">
          <ShoppingCart :size="22" class="text-brand-emerald" aria-hidden="true" />
          <div><p class="text-[14px] font-bold">Simple cart experience</p><p class="text-[12px] text-campus-text-muted">Review quantities before checkout</p></div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-360 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Selected for campus</p>
          <h2 class="mt-2 text-[24px] font-bold">Featured products</h2>
        </div>
        <NuxtLink to="/products" class="flex items-center gap-2 text-[14px] font-bold text-brand-emerald">
          Shop all <ArrowRight :size="17" aria-hidden="true" />
        </NuxtLink>
      </div>
      <div v-if="catalogStore.loading" class="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <AppSkeleton v-for="line in 4" :key="line" variant="card" label="Loading featured products" />
      </div>
      <div v-else class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ProductCard
          v-for="item in featuredProducts"
          :key="item.product.product_id"
          :item="item"
          @add="addToCart"
        />
      </div>
    </section>
  </div>
</template>
