<script setup lang="ts">
import { Filter, Search, SlidersHorizontal } from '@lucide/vue'
import AppBreadcrumb from '~/components/shared/navigation/AppBreadcrumb.vue'
import AppPagination from '~/components/shared/navigation/AppPagination.vue'
import AppSkeleton from '~/components/shared/feedback/AppSkeleton.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import ProductCard from '~/components/customer/products/ProductCard.vue'

definePageMeta({ layout: 'customer' })

const route = useRoute()
const catalogStore = useCatalogStore()
const cartStore = useCartStore()
const searchInput = ref(typeof route.query.search === 'string' ? route.query.search : '')
const ready = ref(false)

function syncFiltersFromRoute() {
  const categoryParam = typeof route.query.category === 'string'
    ? Number(route.query.category)
    : null
  catalogStore.filters.categoryId = Number.isInteger(categoryParam) ? categoryParam : null

  const searchParam = typeof route.query.search === 'string'
    ? route.query.search
    : ''
  catalogStore.filters.search = searchParam
  searchInput.value = searchParam
  catalogStore.filters.page = 1
}

syncFiltersFromRoute()

onMounted(async () => {
  await catalogStore.loadCatalog()
  ready.value = true
})

watch(
  () => [route.query.category, route.query.search],
  () => syncFiltersFromRoute()
)

watch(searchInput, (value) => {
  catalogStore.filters.search = value
  catalogStore.filters.page = 1
})

watch(() => catalogStore.filters.categoryId, (categoryId) => {
  catalogStore.filters.page = 1
  navigateTo({
    path: '/products',
    query: {
      ...(catalogStore.filters.search ? { search: catalogStore.filters.search } : {}),
      ...(categoryId !== null ? { category: String(categoryId) } : {})
    }
  })
})

function clearFilters() {
  searchInput.value = ''
  catalogStore.filters.search = ''
  catalogStore.filters.categoryId = null
  catalogStore.filters.sort = 'featured'
  catalogStore.filters.page = 1
  navigateTo('/products')
}

function addToCart(productId: number) {
  cartStore.addItem(productId, 1)
}

useHead({ title: 'Browse products' })
</script>

<template>
  <div class="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <AppBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Products' }]" />
    <div class="mt-6">
      <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Campus store</p>
      <h1 class="mt-2 text-[32px] font-bold">Browse products</h1>
    </div>

    <div class="mt-8 grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside class="h-fit rounded-campus-lg border border-campus-border bg-campus-surface p-4 lg:sticky lg:top-24">
        <div class="flex items-center gap-2 text-[14px] font-bold">
          <Filter :size="17" aria-hidden="true" />
          Filters
        </div>
        <div class="mt-4 grid gap-2">
          <button
            type="button"
            class="rounded-campus-md border px-3 py-2 text-left text-[13px] font-semibold"
            :class="catalogStore.filters.categoryId === null ? 'border-brand-emerald bg-campus-surface-subtle text-brand-emerald' : 'border-campus-border text-campus-text-secondary'"
            @click="catalogStore.filters.categoryId = null"
          >
            All categories
          </button>
          <button
            v-for="category in catalogStore.categories"
            :key="category.category_id"
            type="button"
            class="rounded-campus-md border px-3 py-2 text-left text-[13px] font-semibold"
            :class="catalogStore.filters.categoryId === category.category_id ? 'border-brand-emerald bg-campus-surface-subtle text-brand-emerald' : 'border-campus-border text-campus-text-secondary'"
            @click="catalogStore.filters.categoryId = category.category_id"
          >
            {{ category.category_name }}
          </button>
        </div>
      </aside>

      <section>
        <div class="grid gap-3 sm:grid-cols-[1fr_220px]">
          <div class="relative">
            <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
            <label for="catalog-search" class="sr-only">Search products</label>
            <input
              id="catalog-search"
              v-model="searchInput"
              type="search"
              class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-4 text-[14px] text-campus-text-primary focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20"
              placeholder="Search by name, description, or SKU"
            >
          </div>
          <div class="relative">
            <SlidersHorizontal :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
            <label for="catalog-sort" class="sr-only">Sort products</label>
            <select
              id="catalog-sort"
              v-model="catalogStore.filters.sort"
              class="h-11 w-full appearance-none rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-3 text-[14px] text-campus-text-primary focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20"
            >
              <option value="featured">Featured</option>
              <option value="name">Name: A to Z</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div class="mt-5 flex items-center justify-between gap-4">
          <p class="text-[13px] text-campus-text-muted">
            {{ catalogStore.filteredProducts.length }} product{{ catalogStore.filteredProducts.length === 1 ? '' : 's' }}
          </p>
          <button v-if="catalogStore.filters.search || catalogStore.filters.categoryId !== null" type="button" class="text-[13px] font-bold text-brand-emerald" @click="clearFilters">
            Clear filters
          </button>
        </div>

        <div v-if="!ready || catalogStore.loading" class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AppSkeleton v-for="line in 6" :key="line" variant="card" label="Loading products" />
        </div>
        <AppAlert v-else-if="catalogStore.error" tone="error" title="Catalog unavailable" dismissible @dismiss="catalogStore.error = ''">
          {{ catalogStore.error }}
        </AppAlert>
        <EmptyState
          v-else-if="catalogStore.filteredProducts.length === 0"
          title="No products match your search"
          description="Try a broader search or remove a category filter."
        >
          <BaseButton variant="secondary" @click="clearFilters">Clear filters</BaseButton>
        </EmptyState>
        <div v-else>
          <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <ProductCard
              v-for="item in catalogStore.paginatedProducts"
              :key="item.product.product_id"
              :item="item"
              @add="addToCart"
            />
          </div>
          <div v-if="catalogStore.totalPages > 1" class="mt-8 flex justify-center">
            <AppPagination v-model:page="catalogStore.filters.page" :total-pages="catalogStore.totalPages" />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
