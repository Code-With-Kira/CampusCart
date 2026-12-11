<script setup lang="ts">
import { LoaderCircle } from '@lucide/vue'
withDefaults(defineProps<{ label?: string; size?: number }>(), { label: 'Loading', size: 24 })
</script>

<template>
  <span class="inline-flex items-center gap-2 text-[13px] text-campus-text-muted" role="status">
    <LoaderCircle :size="size" class="animate-spin text-brand-emerald motion-reduce:animate-none" aria-hidden="true" />
    <span>{{ label }}</span>
  </span>
</template>
