<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string | number
  label?: string
  hint?: string
  error?: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'url'
  placeholder?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
  name?: string
  ariaLabel?: string
  id?: string
}>(), {
  modelValue: '',
  label: '',
  hint: '',
  error: '',
  type: 'text',
  placeholder: '',
  required: false,
  disabled: false,
  autocomplete: 'off',
  name: undefined,
  ariaLabel: '',
  id: ''
})

const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const inputId = computed(() => props.id || `input-${useId()}`)
const describedBy = computed(() => props.error ? `${inputId.value}-error` : props.hint ? `${inputId.value}-hint` : undefined)

function onInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  if (props.type === 'number') {
    emit('update:modelValue', value === '' ? '' : Number(value))
  } else {
    emit('update:modelValue', value)
  }
}
</script>

<template>
  <div class="grid gap-2">
    <label v-if="label" :for="inputId" class="text-[14px] font-semibold text-campus-text-primary">
      {{ label }}
      <span v-if="required" class="text-campus-error" aria-hidden="true">*</span>
    </label>
    <input
      :id="inputId"
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :autocomplete="autocomplete"
      :name="name"
      :aria-label="ariaLabel || undefined"
      :aria-invalid="Boolean(error)"
      :aria-describedby="describedBy"
      class="h-11 w-full rounded-campus-md border bg-campus-surface px-3 text-[14px] text-campus-text-primary shadow-campus-sm transition-colors placeholder:text-campus-text-muted focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20 disabled:cursor-not-allowed disabled:bg-campus-surface-subtle disabled:text-campus-disabled"
      :class="error ? 'border-campus-error' : 'border-campus-border'"
      @input="onInput"
    >
    <p v-if="error" :id="`${inputId}-error`" class="text-[13px] text-campus-error">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId}-hint`" class="text-[13px] text-campus-text-muted">{{ hint }}</p>
  </div>
</template>
