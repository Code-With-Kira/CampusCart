<script setup lang="ts">
import { User } from '@lucide/vue'

withDefaults(defineProps<{ name?: string; src?: string; size?: 'sm' | 'md' | 'lg' }>(), {
  name: '', src: '', size: 'md'
})

const sizeClasses = {
  sm: 'h-8 w-8 text-[12px]',
  md: 'h-10 w-10 text-[14px]',
  lg: 'h-12 w-12 text-[16px]'
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join('')
}
</script>

<template>
  <span
    class="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-campus-full border border-campus-border bg-campus-surface-subtle font-bold text-brand-emerald"
    :class="sizeClasses[size]"
  >
    <img v-if="src" :src="src" :alt="name ? `${name} avatar` : 'User avatar'" class="h-full w-full object-cover">
    <span v-else-if="name">{{ initials(name) }}</span>
    <User v-else :size="size === 'sm' ? 16 : 20" aria-label="User" />
  </span>
</template>
