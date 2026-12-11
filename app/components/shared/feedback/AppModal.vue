<script setup lang="ts">
import { X } from '@lucide/vue'

const props = withDefaults(defineProps<{
  open: boolean
  title: string
  description?: string
  initialFocusSelector?: string
  preventClose?: boolean
}>(), { description: '', initialFocusSelector: '', preventClose: false })
const emit = defineEmits<{ 'update:open': [open: boolean]; close: []; closed: [] }>()
const dialog = ref<HTMLDialogElement>()
const previousFocus = ref<HTMLElement>()
const titleId = computed(() => `modal-title-${useId()}`)

watch(() => props.open, async (open) => {
  await nextTick()
  if (open && dialog.value && !dialog.value.open) {
    previousFocus.value = document.activeElement as HTMLElement
    dialog.value.showModal()
    await nextTick()
    const initialFocus = props.initialFocusSelector
      ? dialog.value.querySelector<HTMLElement>(props.initialFocusSelector)
      : dialog.value.querySelector<HTMLElement>(
          '[autofocus], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href]'
        )
    initialFocus?.focus()
  } else if (!open && dialog.value?.open) {
    dialog.value.close()
    previousFocus.value?.focus()
  }
}, { immediate: true })

function close() {
  if (props.preventClose) return
  emit('update:open', false)
  emit('close')
  previousFocus.value?.focus()
}

function onNativeClose() {
  if (props.open) {
    emit('update:open', false)
    emit('close')
  }
  previousFocus.value?.focus()
  emit('closed')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  }
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <dialog
    ref="dialog"
    class="m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-lg overflow-y-auto rounded-campus-xl border border-campus-border bg-campus-surface p-0 shadow-campus-lg backdrop:bg-black/50"
    :aria-labelledby="titleId"
    @cancel.prevent="close"
    @keydown="onKeydown"
    @click="onBackdropClick"
    @close="onNativeClose"
  >
    <div class="p-5 sm:p-6">
      <header class="flex items-start justify-between gap-4">
        <div>
          <h2 :id="titleId" class="text-[20px] font-semibold text-campus-text-primary">{{ title }}</h2>
          <p v-if="description" class="mt-1 text-[14px] text-campus-text-muted">{{ description }}</p>
        </div>
        <button type="button" :disabled="preventClose" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-campus-md text-campus-text-muted hover:bg-campus-surface-subtle disabled:cursor-not-allowed disabled:opacity-50" aria-label="Close dialog" @click="close">
          <X :size="20" aria-hidden="true" />
        </button>
      </header>
      <div class="mt-5"><slot /></div>
      <footer v-if="$slots.footer" class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>
