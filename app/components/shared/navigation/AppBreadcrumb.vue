<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'

export interface BreadcrumbItem {
  label: string
  to?: string
}

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-1 text-[13px]">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="flex items-center gap-1">
        <NuxtLink
          v-if="item.to && index < items.length - 1"
          :to="item.to"
          class="rounded-campus-sm px-1 py-1 text-campus-text-muted hover:text-brand-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info"
        >
          {{ item.label }}
        </NuxtLink>
        <span v-else class="px-1 py-1 font-semibold text-campus-text-primary" :aria-current="index === items.length - 1 ? 'page' : undefined">
          {{ item.label }}
        </span>
        <ChevronRight v-if="index < items.length - 1" :size="14" class="text-campus-text-muted" aria-hidden="true" />
      </li>
    </ol>
  </nav>
</template>
