<script setup lang="ts">
import { Search, X } from '@lucide/vue'

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  name?: string
  ariaLabel?: string
  id?: string
}>(), { modelValue: '', label: 'Search', placeholder: 'Search CampusCart', disabled: false, name: undefined, ariaLabel: '', id: '' })

const emit = defineEmits<{ 'update:modelValue': [value: string]; search: [] }>()
const inputId = computed(() => props.id || `search-${useId()}`)
</script>

<template>
  <div class="grid gap-2">
    <label :for="inputId" class="text-[14px] font-semibold text-campus-text-primary">{{ label }}</label>
    <div class="relative">
      <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
      <input
        :id="inputId"
        type="search"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :name="name"
        :aria-label="ariaLabel || undefined"
        class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-10 text-[14px] text-campus-text-primary shadow-campus-sm focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20 disabled:cursor-not-allowed disabled:opacity-50"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @keydown.enter.prevent="emit('search')"
      >
      <button
        v-if="modelValue"
        type="button"
        class="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-campus-md text-campus-text-muted hover:bg-campus-surface-subtle disabled:cursor-not-allowed disabled:opacity-50"
        aria-label="Clear search"
        :disabled="disabled"
        @click="emit('update:modelValue', '')"
      >
        <X :size="18" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
