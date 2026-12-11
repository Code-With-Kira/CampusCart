<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  hint?: string
  error?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  rows?: number
  name?: string
  ariaLabel?: string
  id?: string
}>(), { modelValue: '', label: '', hint: '', error: '', placeholder: '', required: false, disabled: false, rows: 4, name: undefined, ariaLabel: '', id: '' })

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const textareaId = computed(() => props.id || `textarea-${useId()}`)
const describedBy = computed(() => props.error ? `${textareaId.value}-error` : props.hint ? `${textareaId.value}-hint` : undefined)
</script>

<template>
  <div class="grid gap-2">
    <label v-if="label" :for="textareaId" class="text-[14px] font-semibold text-campus-text-primary">
      {{ label }} <span v-if="required" class="text-campus-error" aria-hidden="true">*</span>
    </label>
    <textarea
      :id="textareaId"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :rows="rows"
      :name="name"
      :aria-label="ariaLabel || undefined"
      :aria-invalid="Boolean(error)"
      :aria-describedby="describedBy"
      class="w-full resize-y rounded-campus-md border bg-campus-surface px-3 py-2.5 text-[14px] text-campus-text-primary shadow-campus-sm focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20 disabled:cursor-not-allowed disabled:opacity-50"
      :class="error ? 'border-campus-error' : 'border-campus-border'"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" :id="`${textareaId}-error`" class="text-[13px] text-campus-error">{{ error }}</p>
    <p v-else-if="hint" :id="`${textareaId}-hint`" class="text-[13px] text-campus-text-muted">{{ hint }}</p>
  </div>
</template>
