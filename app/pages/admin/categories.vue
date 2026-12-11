<script setup lang="ts">
import { Pencil, Plus, Search } from '@lucide/vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BaseTextarea from '~/components/shared/ui/BaseTextarea.vue'
import BaseSelect from '~/components/shared/ui/BaseSelect.vue'
import type { Category } from '~/types/entities'

definePageMeta({
  layout: 'admin',
  middleware: ['admin']
})

const catalogStore = useCatalogStore()
const adminStore = useAdminStore()
const search = ref('')
const formOpen = ref(false)
const editingId = ref<number | null>(null)
const success = ref('')
const formError = ref('')
const categoryName = ref('')
const description = ref('')
const status = ref('active')

onMounted(async () => {
  await catalogStore.loadCatalog()
})

const existingStatuses = computed(() =>
  [...new Set(catalogStore.categories.map(category => category.status))]
)

const statusOptions = computed(() =>
  existingStatuses.value.map(value => ({ label: value, value }))
)

const filteredCategories = computed(() => {
  const term = search.value.trim().toLowerCase()
  if (!term) return catalogStore.categories
  return catalogStore.categories.filter(category =>
    category.category_name.toLowerCase().includes(term)
    || category.description.toLowerCase().includes(term)
  )
})

function openCreate() {
  editingId.value = null
  categoryName.value = ''
  description.value = ''
  status.value = existingStatuses.value[0] ?? 'active'
  formError.value = ''
  formOpen.value = true
}

function openEdit(category: Category) {
  editingId.value = category.category_id
  categoryName.value = category.category_name
  description.value = category.description
  status.value = category.status
  formError.value = ''
  formOpen.value = true
}

function saveCategory() {
  if (!categoryName.value.trim() || !description.value.trim() || !status.value.trim()) {
    formError.value = 'Complete the category name, description, and status.'
    return
  }
  const now = new Date().toISOString()
  const existing = editingId.value
    ? catalogStore.categories.find(category => category.category_id === editingId.value)
    : null
  const category: Category = {
    category_id: editingId.value
      ?? (Math.max(0, ...catalogStore.categories.map(item => item.category_id)) + 1),
    category_name: categoryName.value.trim(),
    description: description.value.trim(),
    status: status.value,
    created_at: existing?.created_at ?? now,
    updated_at: now
  }
  adminStore.upsertCategory(category)
  success.value = editingId.value ? 'Category updated.' : 'Category created.'
  formOpen.value = false
}

function productCount(categoryId: number) {
  return catalogStore.products.filter(product => product.category_id === categoryId).length
}

useHead({ title: 'Admin Categories' })
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Catalog management</p>
        <h1 class="mt-2 text-[32px] font-bold">Categories</h1>
      </div>
      <BaseButton @click="openCreate">
        <Plus :size="18" aria-hidden="true" />
        Add category
      </BaseButton>
    </div>

    <AppAlert v-if="success" tone="success" title="Category updated" class="mt-6" dismissible @dismiss="success = ''">
      {{ success }}
    </AppAlert>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-4 sm:p-5">
      <div class="relative max-w-xl">
        <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
        <label for="admin-category-search" class="sr-only">Search categories</label>
        <input
          id="admin-category-search"
          v-model="search"
          type="search"
          class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-3 text-[14px] focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20"
          placeholder="Search category name or description"
        >
      </div>

      <p class="mt-4 text-[13px] text-campus-text-muted">
        {{ filteredCategories.length }} {{ filteredCategories.length === 1 ? 'category' : 'categories' }}
      </p>

      <div v-if="filteredCategories.length" class="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="category in filteredCategories" :key="category.category_id" class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="truncate text-[16px] font-bold">{{ category.category_name }}</h2>
              <p class="mt-2 line-clamp-2 text-[13px] leading-5 text-campus-text-muted">{{ category.description }}</p>
            </div>
            <AppBadge :tone="category.status === 'active' ? 'success' : 'neutral'">
              {{ category.status }}
            </AppBadge>
          </div>
          <p class="mt-5 text-[13px] text-campus-text-secondary">
            {{ productCount(category.category_id) }} product{{ productCount(category.category_id) === 1 ? '' : 's' }}
          </p>
          <BaseButton variant="secondary" size="sm" class="mt-4" @click="openEdit(category)">
            <Pencil :size="15" aria-hidden="true" />
            Edit
          </BaseButton>
        </article>
      </div>

      <EmptyState v-else title="No categories found" description="Try a different search or create a category." />
    </section>

    <AppModal v-model:open="formOpen" :title="editingId ? 'Edit category' : 'Create category'" :description="editingId ? 'Update the existing category record.' : 'Add a category to the frontend catalog.'">
      <div class="grid gap-4">
        <BaseInput v-model="categoryName" label="Category name" name="category_name" required />
        <BaseTextarea v-model="description" label="Description" name="description" required />
        <BaseSelect v-model="status" label="Status" name="status" :options="statusOptions" required />
      </div>
      <p v-if="formError" class="mt-4 text-[13px] font-semibold text-campus-error">{{ formError }}</p>
      <template #footer>
        <BaseButton variant="secondary" @click="formOpen = false">Cancel</BaseButton>
        <BaseButton @click="saveCategory">{{ editingId ? 'Save changes' : 'Create category' }}</BaseButton>
      </template>
    </AppModal>
  </div>
</template>
