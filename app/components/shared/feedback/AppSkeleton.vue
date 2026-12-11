<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'line' | 'card' | 'circle'; lines?: number; label?: string }>(), {
  variant: 'line',
  lines: 3,
  label: ''
})
</script>

<template>
  <div :role="label ? 'status' : undefined" :aria-label="label || undefined">
  <div v-if="variant === 'circle'" class="h-10 w-10 animate-pulse rounded-campus-full bg-campus-surface-subtle motion-reduce:animate-none" aria-hidden="true" />
  <div v-else-if="variant === 'card'" class="grid gap-3 rounded-campus-lg border border-campus-border bg-campus-surface p-5" aria-hidden="true">
    <div class="h-32 animate-pulse rounded-campus-md bg-campus-surface-subtle motion-reduce:animate-none" />
    <div class="h-4 w-3/4 animate-pulse rounded-campus-sm bg-campus-surface-subtle motion-reduce:animate-none" />
  </div>
  <div v-else class="grid gap-2" aria-hidden="true">
    <div
      v-for="line in lines"
      :key="line"
      class="h-3 animate-pulse rounded-campus-sm bg-campus-surface-subtle motion-reduce:animate-none"
      :class="line === lines ? 'w-2/3' : 'w-full'"
    />
  </div>
  </div>
</template>
