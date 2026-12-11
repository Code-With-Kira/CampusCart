<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

withDefaults(defineProps<{ text: string; position?: 'top' | 'bottom' }>(), { position: 'top' })
const open = ref(false)
const trigger = ref<HTMLElement>()
const tooltipId = `tooltip-${useId()}`
const horizontalPosition = ref<'left' | 'center' | 'right'>('center')

function syncTriggerDescription() {
  const triggerElement = trigger.value?.firstElementChild
  if (triggerElement instanceof HTMLElement) {
    if (open.value) triggerElement.setAttribute('aria-describedby', tooltipId)
    else triggerElement.removeAttribute('aria-describedby')
  }
}

async function showTooltip() {
  open.value = true
  await nextTick()
  syncTriggerDescription()
  if (!trigger.value) return
  const triggerRect = trigger.value.getBoundingClientRect()
  const estimatedWidth = 256
  if (triggerRect.left < estimatedWidth / 2) horizontalPosition.value = 'left'
  else if (triggerRect.right > window.innerWidth - estimatedWidth / 2) horizontalPosition.value = 'right'
  else horizontalPosition.value = 'center'
}

function hideTooltip() {
  open.value = false
  syncTriggerDescription()
}

onMounted(syncTriggerDescription)

watch(open, () => {
  syncTriggerDescription()
})

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') hideTooltip()
}

function onDocumentPointer(event: PointerEvent) {
  if (trigger.value && !trigger.value.contains(event.target as Node)) hideTooltip()
}

onMounted(() => document.addEventListener('pointerdown', onDocumentPointer))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocumentPointer))
</script>

<template>
  <span
    ref="trigger"
    class="relative inline-flex"
    @mouseenter="showTooltip"
    @mouseleave="hideTooltip"
    @focusin="showTooltip"
    @focusout="hideTooltip"
    @keydown="onKeydown"
    @click="showTooltip"
  >
    <slot />
    <span
      v-if="open"
      :id="tooltipId"
      role="tooltip"
      class="absolute z-50 w-max max-w-[min(16rem,calc(100vw-32px))] rounded-campus-md bg-campus-text-primary px-3 py-2 text-center text-[12px] text-white shadow-campus-md"
      :class="[
        position === 'top' ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+8px)]',
        horizontalPosition === 'left' ? 'left-0' : horizontalPosition === 'right' ? 'right-0' : 'left-1/2 -translate-x-1/2'
      ]"
    >
      {{ text }}
    </span>
  </span>
</template>
