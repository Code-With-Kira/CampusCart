<script setup lang="ts">
import { Inbox } from '@lucide/vue'
withDefaults(defineProps<{ title: string; description?: string }>(), { description: '' })
</script>

<template>
  <section class="grid justify-items-center rounded-campus-lg border border-campus-border bg-campus-surface px-6 py-10 text-center">
    <span class="mb-4 flex h-12 w-12 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
      <Inbox :size="24" aria-hidden="true" />
    </span>
    <h2 class="mb-2 text-[20px] font-semibold text-campus-text-primary">{{ title }}</h2>
    <p v-if="description" class="mb-5 max-w-md text-[14px] text-campus-text-muted">{{ description }}</p>
    <slot />
  </section>
</template>
