<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  modelValue?: string | number
  label?: string
  hint?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
  required?: boolean
  disabled?: boolean
  name?: string
  ariaLabel?: string
  id?: string
}>(), { modelValue: '', label: '', hint: '', error: '', placeholder: 'Select an option', required: false, disabled: false, name: undefined, ariaLabel: '', id: '' })

const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const selectId = computed(() => props.id || `select-${useId()}`)
const describedBy = computed(() => props.error ? `${selectId.value}-error` : props.hint ? `${selectId.value}-hint` : undefined)

function onChange(event: Event) {
  const selected = (event.target as HTMLSelectElement).value
  const option = props.options.find(item => String(item.value) === selected)
  emit('update:modelValue', option ? option.value : selected)
}
</script>

<template>
  <div class="grid gap-2">
    <label v-if="label" :for="selectId" class="text-[14px] font-semibold text-campus-text-primary">
      {{ label }} <span v-if="required" class="text-campus-error" aria-hidden="true">*</span>
    </label>
    <div class="relative">
      <select
        :id="selectId"
        :value="modelValue"
        :required="required"
        :disabled="disabled"
        :name="name"
        :aria-label="ariaLabel || undefined"
        :aria-invalid="Boolean(error)"
        :aria-describedby="describedBy"
        class="h-11 w-full appearance-none rounded-campus-md border bg-campus-surface px-3 pr-10 text-[14px] text-campus-text-primary shadow-campus-sm focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20 disabled:cursor-not-allowed disabled:opacity-50"
        :class="error ? 'border-campus-error' : 'border-campus-border'"
        @change="onChange"
      >
        <option value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value" :disabled="option.disabled">
          {{ option.label }}
        </option>
      </select>
      <ChevronDown :size="18" class="pointer-events-none absolute right-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
    </div>
    <p v-if="error" :id="`${selectId}-error`" class="text-[13px] text-campus-error">{{ error }}</p>
    <p v-else-if="hint" :id="`${selectId}-hint`" class="text-[13px] text-campus-text-muted">{{ hint }}</p>
  </div>
</template>
