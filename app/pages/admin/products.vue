<script setup lang="ts">
import { Eye, Pencil, Plus, Search } from '@lucide/vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BaseTextarea from '~/components/shared/ui/BaseTextarea.vue'
import BaseSelect from '~/components/shared/ui/BaseSelect.vue'
import AppPagination from '~/components/shared/navigation/AppPagination.vue'
import { formatCurrency } from '~/utils/currency'
import type { Product } from '~/types/entities'

definePageMeta({
  layout: 'admin',
  middleware: ['admin']
})

const catalogStore = useCatalogStore()
const adminStore = useAdminStore()
const search = ref('')
const categoryId = ref<string | number>('')
const status = ref('')
const page = ref(1)
const pageSize = 8
const formOpen = ref(false)
const viewOpen = ref(false)
const editingId = ref<number | null>(null)
const viewedProduct = ref<Product | null>(null)
const success = ref('')
const formError = ref('')

const productName = ref('')
const sku = ref('')
const description = ref('')
const selectedCategoryId = ref<number | ''>('')
const price = ref<number>(0)
const stockQuantity = ref<number>(0)
const productStatus = ref<'available' | 'out_of_stock'>('available')
const imageUrl = ref('')

onMounted(async () => {
  await catalogStore.loadCatalog()
})

const categoryOptions = computed(() =>
  catalogStore.categories.map(category => ({
    label: category.category_name,
    value: category.category_id
  }))
)

const statusOptions = [
  { label: 'Available', value: 'available' },
  { label: 'Out of stock', value: 'out_of_stock' }
]

const filteredProducts = computed(() => {
  const term = search.value.trim().toLowerCase()
  let items = catalogStore.products.map(product => ({ ...product }))
  if (term) {
    items = items.filter(product =>
      product.product_name.toLowerCase().includes(term)
      || product.sku.toLowerCase().includes(term)
    )
  }
  if (categoryId.value !== '') {
    const selectedCategoryId = Number(categoryId.value)
    items = items.filter(product => product.category_id === selectedCategoryId)
  }
  if (status.value) {
    items = items.filter(product => product.status === status.value)
  }
  return items
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredProducts.value.length / pageSize))
)

const paginatedProducts = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredProducts.value.slice(start, start + pageSize)
})

watch(search, () => { page.value = 1 })
watch(categoryId, () => { page.value = 1 })
watch(status, () => { page.value = 1 })

function openCreate() {
  editingId.value = null
  productName.value = ''
  sku.value = ''
  description.value = ''
  selectedCategoryId.value = categoryOptions.value[0]?.value ?? ''
  price.value = 0
  stockQuantity.value = 0
  productStatus.value = 'available'
  imageUrl.value = '/products/1.jpg'
  formError.value = ''
  formOpen.value = true
}

function openEdit(product: Product) {
  editingId.value = product.product_id
  productName.value = product.product_name
  sku.value = product.sku
  description.value = product.description
  selectedCategoryId.value = product.category_id
  price.value = product.price
  stockQuantity.value = product.stock_quantity
  productStatus.value = product.status === 'out_of_stock'
    ? 'out_of_stock'
    : 'available'
  const presentation = catalogStore.getPresentation(product.product_id)
  imageUrl.value = presentation?.image_url ?? '/products/1.jpg'
  formError.value = ''
  formOpen.value = true
}

function openView(product: Product) {
  viewedProduct.value = product
  viewOpen.value = true
}

function saveProduct() {
  if (
    !productName.value.trim()
    || !sku.value.trim()
    || !description.value.trim()
    || selectedCategoryId.value === ''
  ) {
    formError.value = 'Complete the product name, SKU, description, and category.'
    return
  }
  if (!Number.isFinite(price.value) || price.value < 0) {
    formError.value = 'Enter a valid non-negative price.'
    return
  }
  if (!Number.isInteger(stockQuantity.value) || stockQuantity.value < 0) {
    formError.value = 'Enter a valid non-negative stock quantity.'
    return
  }

  const now = new Date().toISOString()
  const id = editingId.value
    ?? (Math.max(0, ...catalogStore.products.map(product => product.product_id)) + 1)
  const existing = editingId.value
    ? catalogStore.products.find(product => product.product_id === editingId.value)
    : null
  const product: Product = {
    product_id: id,
    category_id: Number(selectedCategoryId.value),
    sku: sku.value.trim(),
    product_name: productName.value.trim(),
    description: description.value.trim(),
    price: Number(price.value),
    stock_quantity: Number(stockQuantity.value),
    status: productStatus.value,
    created_at: existing?.created_at ?? now,
    updated_at: now
  }

  adminStore.upsertProduct(product, imageUrl.value.trim() || '/products/1.jpg')
  success.value = editingId.value ? 'Product updated.' : 'Product created.'
  formOpen.value = false
}

function categoryName(categoryId: number) {
  return catalogStore.categories.find(category => category.category_id === categoryId)?.category_name ?? 'Uncategorized'
}

useHead({ title: 'Admin Products' })
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Catalog management</p>
        <h1 class="mt-2 text-[32px] font-bold">Products</h1>
      </div>
      <BaseButton @click="openCreate">
        <Plus :size="18" aria-hidden="true" />
        Add product
      </BaseButton>
    </div>

    <AppAlert v-if="success" tone="success" title="Product updated" class="mt-6" dismissible @dismiss="success = ''">
      {{ success }}
    </AppAlert>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-4 sm:p-5">
      <div class="grid gap-3 md:grid-cols-[1fr_220px_180px]">
        <div class="relative">
          <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
          <label for="admin-product-search" class="sr-only">Search products</label>
          <input
            id="admin-product-search"
            v-model="search"
            type="search"
            class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-3 text-[14px] focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20"
            placeholder="Search name or SKU"
          >
        </div>
        <BaseSelect v-model="categoryId" label="" aria-label="Filter by category" :options="[{ label: 'All categories', value: '' }, ...categoryOptions]" />
        <BaseSelect v-model="status" label="" aria-label="Filter by availability" :options="[{ label: 'All statuses', value: '' }, ...statusOptions]" />
      </div>

      <p class="mt-4 text-[13px] text-campus-text-muted">
        {{ filteredProducts.length }} product{{ filteredProducts.length === 1 ? '' : 's' }}
      </p>

      <div v-if="paginatedProducts.length" class="mt-4 max-w-full overflow-x-auto">
        <table class="w-full min-w-190 border-collapse text-left text-[13px]">
          <thead>
            <tr class="border-b border-campus-border text-campus-text-muted">
              <th class="py-3 font-semibold">Product</th>
              <th class="py-3 font-semibold">Category</th>
              <th class="py-3 font-semibold">Price</th>
              <th class="py-3 font-semibold">Stock</th>
              <th class="py-3 font-semibold">Status</th>
              <th class="py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in paginatedProducts" :key="product.product_id" class="border-b border-campus-border last:border-0">
              <td class="py-3">
                <p class="font-semibold">{{ product.product_name }}</p>
                <p class="mt-1 text-[12px] text-campus-text-muted">{{ product.sku }}</p>
              </td>
              <td class="py-3">{{ categoryName(product.category_id) }}</td>
              <td class="py-3 font-bold">{{ formatCurrency(product.price) }}</td>
              <td class="py-3">{{ product.stock_quantity }}</td>
              <td class="py-3">
                <AppBadge :tone="product.status === 'available' ? 'success' : 'error'">
                  {{ product.status }}
                </AppBadge>
              </td>
              <td class="py-3">
                <div class="flex justify-end gap-1">
                  <button type="button" class="flex h-11 w-11 items-center justify-center rounded-campus-md text-campus-text-muted hover:bg-campus-surface-subtle" :aria-label="`View ${product.product_name}`" @click="openView(product)">
                    <Eye :size="18" aria-hidden="true" />
                  </button>
                  <button type="button" class="flex h-11 w-11 items-center justify-center rounded-campus-md text-brand-emerald hover:bg-campus-surface-subtle" :aria-label="`Edit ${product.product_name}`" @click="openEdit(product)">
                    <Pencil :size="18" aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <EmptyState v-else title="No products found" description="Try changing the search or filters." />

      <div v-if="totalPages > 1" class="mt-6 flex justify-center">
        <AppPagination v-model:page="page" :total-pages="totalPages" />
      </div>
    </section>

    <AppModal v-model:open="formOpen" :title="editingId ? 'Edit product' : 'Create product'" :description="editingId ? 'Update the existing product record.' : 'Add a product to the frontend catalog.'">
      <div class="grid gap-4 sm:grid-cols-2">
        <BaseInput v-model="productName" label="Product name" name="product_name" required />
        <BaseInput v-model="sku" label="SKU" name="sku" required />
        <BaseSelect v-model="selectedCategoryId" label="Category" name="category_id" :options="categoryOptions" placeholder="Select category" required />
        <BaseSelect v-model="productStatus" label="Availability status" name="status" :options="statusOptions" required />
        <BaseInput v-model="price" label="Price" type="number" name="price" required />
        <BaseInput v-model="stockQuantity" label="Stock quantity" type="number" name="stock_quantity" required />
        <div class="sm:col-span-2">
          <BaseTextarea v-model="description" label="Description" name="description" required />
        </div>
        <div class="sm:col-span-2">
          <BaseInput v-model="imageUrl" label="Image path" name="image_url" placeholder="/products/1.jpg" />
        </div>
      </div>
      <p v-if="formError" class="mt-4 text-[13px] font-semibold text-campus-error">{{ formError }}</p>
      <template #footer>
        <BaseButton variant="secondary" @click="formOpen = false">Cancel</BaseButton>
        <BaseButton @click="saveProduct">{{ editingId ? 'Save changes' : 'Create product' }}</BaseButton>
      </template>
    </AppModal>

    <AppModal v-model:open="viewOpen" :title="viewedProduct?.product_name ?? 'Product details'">
      <div v-if="viewedProduct" class="grid gap-4">
        <p class="text-[13px] font-bold text-campus-text-muted">{{ viewedProduct.sku }}</p>
        <p class="text-[14px] text-campus-text-secondary">{{ viewedProduct.description }}</p>
        <dl class="grid gap-3 rounded-campus-md border border-campus-border p-4 text-[14px]">
          <div class="flex justify-between"><dt>Category</dt><dd class="font-bold">{{ categoryName(viewedProduct.category_id) }}</dd></div>
          <div class="flex justify-between"><dt>Price</dt><dd class="font-bold">{{ formatCurrency(viewedProduct.price) }}</dd></div>
          <div class="flex justify-between"><dt>Stock</dt><dd class="font-bold">{{ viewedProduct.stock_quantity }}</dd></div>
          <div class="flex justify-between"><dt>Status</dt><dd class="font-bold">{{ viewedProduct.status }}</dd></div>
        </dl>
      </div>
      <template #footer>
        <BaseButton variant="secondary" @click="viewOpen = false">Close</BaseButton>
      </template>
    </AppModal>
  </div>
</template>
