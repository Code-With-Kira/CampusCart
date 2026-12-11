<script setup lang="ts">
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from '@lucide/vue'

type AlertTone = 'success' | 'warning' | 'error' | 'info'
const props = withDefaults(defineProps<{ tone?: AlertTone; title: string; dismissible?: boolean }>(), {
  tone: 'info',
  dismissible: false
})
const emit = defineEmits<{ dismiss: [] }>()

const icon = computed(() => ({
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
  info: Info
}[props.tone]))

const toneClasses: Record<AlertTone, string> = {
  success: 'border-campus-success bg-campus-success-subtle text-campus-success',
  warning: 'border-campus-warning bg-campus-warning-subtle text-campus-warning',
  error: 'border-campus-error bg-campus-error-subtle text-campus-error',
  info: 'border-campus-info bg-campus-info-subtle text-campus-info'
}
</script>

<template>
  <div :class="toneClasses[tone]" class="flex items-start gap-3 rounded-campus-lg border p-4" role="alert">
    <component :is="icon" :size="20" class="mt-0.5 shrink-0" aria-hidden="true" />
    <div class="min-w-0 flex-1">
      <p class="mb-1 font-semibold">{{ title }}</p>
      <div class="text-[13px] text-campus-text-secondary"><slot /></div>
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="flex h-11 w-11 shrink-0 items-center justify-center rounded-campus-md text-current hover:bg-black/5"
      aria-label="Dismiss alert"
      @click="emit('dismiss')"
    >
      <X :size="17" aria-hidden="true" />
    </button>
  </div>
</template>
