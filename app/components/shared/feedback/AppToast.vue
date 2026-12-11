<script setup lang="ts">
import { CircleCheck, CircleAlert, Info, TriangleAlert, X } from '@lucide/vue'

type ToastTone = 'success' | 'warning' | 'error' | 'info'
const props = withDefaults(defineProps<{ tone?: ToastTone; title: string; description?: string }>(), {
  tone: 'info',
  description: ''
})
const emit = defineEmits<{ dismiss: [] }>()

const iconComponent = {
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
  info: Info
}

const iconToneClasses: Record<ToastTone, string> = {
  success: 'text-campus-success',
  warning: 'text-campus-warning',
  error: 'text-campus-error',
  info: 'text-campus-info'
}
</script>

<template>
  <aside
    class="flex w-full max-w-sm items-start gap-3 rounded-campus-lg border border-campus-border bg-campus-surface p-4 shadow-campus-lg"
    :role="props.tone === 'error' || props.tone === 'warning' ? 'alert' : 'status'"
    :aria-live="props.tone === 'error' || props.tone === 'warning' ? 'assertive' : 'polite'"
  >
    <component :is="iconComponent[tone]" :size="20" class="mt-0.5 shrink-0" :class="iconToneClasses[tone]" aria-hidden="true" />
    <div class="min-w-0 flex-1">
      <p class="text-[14px] font-semibold text-campus-text-primary">{{ title }}</p>
      <p v-if="description" class="mt-1 text-[13px] text-campus-text-muted">{{ description }}</p>
    </div>
    <button type="button" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-campus-md text-campus-text-muted hover:bg-campus-surface-subtle" aria-label="Dismiss notification" @click="emit('dismiss')">
      <X :size="17" aria-hidden="true" />
    </button>
  </aside>
</template>
