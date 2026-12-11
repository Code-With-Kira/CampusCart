<script setup lang="ts">
import { Eye, EyeOff } from '@lucide/vue'

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  hint?: string
  error?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
  name?: string
  ariaLabel?: string
  id?: string
}>(), {
  modelValue: '', label: '', hint: '', error: '', placeholder: '',
  required: false, disabled: false, autocomplete: 'current-password', name: undefined, ariaLabel: '', id: ''
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const visible = ref(false)
const inputId = computed(() => props.id || `password-${useId()}`)
const describedBy = computed(() => props.error ? `${inputId.value}-error` : props.hint ? `${inputId.value}-hint` : undefined)
</script>

<template>
  <div class="grid gap-2">
    <label v-if="label" :for="inputId" class="text-[14px] font-semibold text-campus-text-primary">
      {{ label }} <span v-if="required" class="text-campus-error" aria-hidden="true">*</span>
    </label>
    <div class="relative">
      <input
        :id="inputId"
        :value="modelValue"
        :type="visible ? 'text' : 'password'"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :name="name"
        :aria-label="ariaLabel || undefined"
        :aria-invalid="Boolean(error)"
        :aria-describedby="describedBy"
        class="h-11 w-full rounded-campus-md border bg-campus-surface px-3 pr-11 text-[14px] text-campus-text-primary shadow-campus-sm focus:border-campus-info focus:outline-none focus:ring-2 focus:ring-campus-info/20 disabled:cursor-not-allowed disabled:opacity-50"
        :class="error ? 'border-campus-error' : 'border-campus-border'"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      >
      <button
        type="button"
        class="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-campus-md text-campus-text-muted hover:bg-campus-surface-subtle disabled:cursor-not-allowed disabled:opacity-50"
        :aria-label="visible ? 'Hide password' : 'Show password'"
        :aria-pressed="visible"
        :disabled="disabled"
        @click="visible = !visible"
      >
        <EyeOff v-if="visible" :size="18" aria-hidden="true" />
        <Eye v-else :size="18" aria-hidden="true" />
      </button>
    </div>
    <p v-if="error" :id="`${inputId}-error`" class="text-[13px] text-campus-error">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId}-hint`" class="text-[13px] text-campus-text-muted">{{ hint }}</p>
  </div>
</template>
