<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'

const props = withDefaults(defineProps<{ page?: number; totalPages?: number }>(), {
  page: 1,
  totalPages: 1
})
const emit = defineEmits<{ 'update:page': [page: number] }>()

const pages = computed(() => {
  const current = Math.max(1, Math.min(props.page, props.totalPages))
  const values = new Set<number>([1, props.totalPages, current - 1, current, current + 1])
  return [...values].filter(page => page >= 1 && page <= props.totalPages).sort((a, b) => a - b)
})

function changePage(page: number) {
  if (page >= 1 && page <= props.totalPages && page !== props.page) emit('update:page', page)
}
</script>

<template>
  <nav aria-label="Pagination" class="flex flex-wrap items-center gap-1">
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center rounded-campus-md border border-campus-border bg-campus-surface text-campus-text-secondary hover:bg-campus-surface-subtle disabled:cursor-not-allowed disabled:opacity-50"
      :disabled="page <= 1"
      aria-label="Previous page"
      @click="changePage(page - 1)"
    >
      <ChevronLeft :size="18" aria-hidden="true" />
    </button>
    <template v-for="(item, index) in pages" :key="item">
      <span v-if="index > 0 && item - pages[index - 1]! > 1" class="px-1 text-campus-text-muted" aria-hidden="true">...</span>
      <button
        type="button"
        class="h-11 min-w-11 rounded-campus-md border px-2 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info"
        :class="item === page ? 'border-brand-emerald bg-brand-emerald text-white' : 'border-campus-border bg-campus-surface text-campus-text-secondary hover:bg-campus-surface-subtle'"
        :aria-current="item === page ? 'page' : undefined"
        :aria-label="`Page ${item}`"
        @click="changePage(item)"
      >
        {{ item }}
      </button>
    </template>
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center rounded-campus-md border border-campus-border bg-campus-surface text-campus-text-secondary hover:bg-campus-surface-subtle disabled:cursor-not-allowed disabled:opacity-50"
      :disabled="page >= totalPages"
      aria-label="Next page"
      @click="changePage(page + 1)"
    >
      <ChevronRight :size="18" aria-hidden="true" />
    </button>
  </nav>
</template>
