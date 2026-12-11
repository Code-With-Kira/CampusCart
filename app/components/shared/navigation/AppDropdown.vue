<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

withDefaults(defineProps<{ label: string; align?: 'left' | 'right' }>(), {
  align: 'right'
})

const open = ref(false)
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
const menuId = `dropdown-menu-${useId()}`
const menuStyle = ref<Record<string, string>>({})

function menuItems() {
  return [...(menu.value?.querySelectorAll<HTMLElement>(
    '[role="menuitem"]:not([aria-disabled="true"]):not(:disabled)'
  ) ?? [])]
}

function closeAndRestoreFocus() {
  open.value = false
  trigger.value?.focus()
}

function openAndFocus(position: 'first' | 'last') {
  open.value = true
  nextTick(() => {
    const items = menuItems()
    if (trigger.value && menu.value) {
      const triggerRect = trigger.value.getBoundingClientRect()
      const menuRect = menu.value.getBoundingClientRect()
      const viewportPadding = 16
      const left = Math.max(
        viewportPadding,
        Math.min(
          triggerRect.left,
          window.innerWidth - menuRect.width - viewportPadding
        )
      )
      const availableBelow = window.innerHeight - triggerRect.bottom - viewportPadding
      const top = availableBelow >= menuRect.height
        ? triggerRect.bottom + 8
        : Math.max(viewportPadding, triggerRect.top - menuRect.height - 8)
      menuStyle.value = {
        left: `${left}px`,
        top: `${top}px`
      }
    }
    if (position === 'first') items[0]?.focus()
    else items.at(-1)?.focus()
  })
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    if (!open.value) openAndFocus('first')
    else closeAndRestoreFocus()
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    openAndFocus('first')
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    openAndFocus('last')
  }
}

function onMenuKeydown(event: KeyboardEvent) {
  const items = menuItems()
  if (items.length === 0) return
  const currentIndex = items.indexOf(document.activeElement as HTMLElement)

  if (event.key === 'Escape') {
    event.preventDefault()
    closeAndRestoreFocus()
  } else if (event.key === 'Tab') {
    open.value = false
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    items[(currentIndex + 1) % items.length]?.focus()
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    items[(currentIndex - 1 + items.length) % items.length]?.focus()
  } else if (event.key === 'Home') {
    event.preventDefault()
    items[0]?.focus()
  } else if (event.key === 'End') {
    event.preventDefault()
    items.at(-1)?.focus()
  }
}

function onDocumentPointer(event: PointerEvent) {
  if (root.value && !root.value.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('pointerdown', onDocumentPointer))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocumentPointer))
</script>

<template>
  <div ref="root" class="relative inline-flex">
    <button
      ref="trigger"
      type="button"
      class="inline-flex h-11 items-center gap-2 rounded-campus-md border border-campus-border bg-campus-surface px-4 text-[14px] font-semibold text-campus-text-primary hover:bg-campus-surface-subtle"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="open ? menuId : undefined"
      @click="open ? closeAndRestoreFocus() : openAndFocus('first')"
      @keydown="onTriggerKeydown"
    >
      {{ label }}
      <ChevronDown :size="17" :class="open ? 'rotate-180' : ''" class="transition-transform duration-150 motion-reduce:transition-none" aria-hidden="true" />
    </button>
    <div
      v-if="open"
      :id="menuId"
      ref="menu"
      role="menu"
      :style="menuStyle"
      class="fixed z-40 max-h-[calc(100dvh-32px)] max-w-[calc(100vw-32px)] min-w-48 overflow-y-auto rounded-campus-lg border border-campus-border bg-campus-surface p-1.5 shadow-campus-md"
      @keydown="onMenuKeydown"
    >
      <slot :close="closeAndRestoreFocus" />
    </div>
  </div>
</template>
