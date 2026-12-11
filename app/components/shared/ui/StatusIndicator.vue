<script setup lang="ts">
type StatusTone = 'success' | 'warning' | 'error' | 'info' | 'neutral'
withDefaults(defineProps<{ tone?: StatusTone; label: string }>(), { tone: 'neutral' })

const dotClasses: Record<StatusTone, string> = {
  success: 'bg-campus-success',
  warning: 'bg-campus-warning',
  error: 'bg-campus-error',
  info: 'bg-campus-info',
  neutral: 'bg-campus-disabled'
}
</script>

<template>
  <span class="inline-flex items-center gap-2 text-[13px] font-medium text-campus-text-secondary">
    <span class="h-2 w-2 shrink-0 rounded-campus-full" :class="dotClasses[tone]" aria-hidden="true" />
    {{ label }}
  </span>
</template>
