<script setup lang="ts">
withDefaults(defineProps<{ padding?: 'none' | 'sm' | 'md' | 'lg'; interactive?: boolean }>(), {
  padding: 'md',
  interactive: false
})

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6'
}
</script>

<template>
  <div
    class="rounded-campus-lg border border-campus-border bg-campus-surface shadow-campus-sm"
    :class="[paddingClasses[padding], interactive ? 'transition-shadow duration-200 hover:shadow-campus-md' : '']"
  >
    <slot />
  </div>
</template>
