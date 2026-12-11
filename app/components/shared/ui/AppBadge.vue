<script setup lang="ts">
type BadgeTone = 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'emerald'
withDefaults(defineProps<{ tone?: BadgeTone }>(), { tone: 'neutral' })

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'border-campus-border bg-campus-surface-subtle text-campus-text-secondary',
  success: 'border-campus-success bg-campus-success-subtle text-campus-success',
  warning: 'border-campus-warning bg-campus-warning-subtle text-campus-warning',
  error: 'border-campus-error bg-campus-error-subtle text-campus-error',
  info: 'border-campus-info bg-campus-info-subtle text-campus-info',
  emerald: 'border-brand-green bg-campus-success-subtle text-brand-emerald'
}
</script>

<template>
  <span class="inline-flex min-h-6 items-center rounded-campus-full border px-2.5 py-1 text-[12px] font-semibold leading-none" :class="toneClasses[tone]">
    <slot />
  </span>
</template>
