<script setup lang="ts">
import { TriangleAlert } from '@lucide/vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'

const props = withDefaults(defineProps<{
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  loading?: boolean
  warningText?: string
}>(), { confirmLabel: 'Confirm', cancelLabel: 'Cancel', loading: false, warningText: '' })

const emit = defineEmits<{ 'update:open': [open: boolean]; confirm: []; cancel: []; closed: [] }>()

function cancel() {
  if (props.loading) return
  emit('cancel')
  emit('update:open', false)
}

function confirm() {
  if (props.loading) return
  emit('confirm')
}
</script>

<template>
  <AppModal :open="open" :title="title" :description="description" :prevent-close="loading" @update:open="emit('update:open', $event)" @closed="emit('closed')">
    <div v-if="warningText" class="flex items-start gap-3 rounded-campus-md border border-campus-warning bg-campus-warning-subtle p-4">
      <TriangleAlert :size="20" class="mt-0.5 shrink-0 text-campus-warning" aria-hidden="true" />
      <p class="text-[13px] text-campus-text-secondary">{{ warningText }}</p>
    </div>
    <template #footer>
      <BaseButton variant="secondary" :disabled="loading" @click="cancel">{{ cancelLabel }}</BaseButton>
      <BaseButton variant="destructive" :loading="loading" @click="confirm">{{ confirmLabel }}</BaseButton>
    </template>
  </AppModal>
</template>
