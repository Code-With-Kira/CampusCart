<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string | number
  value: string | number
  name: string
  label: string
  description?: string
  disabled?: boolean
  required?: boolean
  ariaLabel?: string
  id?: string
}>(), { modelValue: '', description: '', disabled: false, required: false, ariaLabel: '', id: '' })
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const radioId = computed(() => props.id || `radio-${useId()}`)
</script>

<template>
  <div class="flex items-start gap-3">
    <input
      :id="radioId"
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      :required="required"
      :aria-label="ariaLabel || undefined"
      class="mt-0.5 h-5 w-5 border-campus-border text-brand-emerald accent-brand-emerald focus:ring-2 focus:ring-campus-info"
      @change="emit('update:modelValue', value)"
    >
    <label :for="radioId" class="grid gap-1 text-[14px] text-campus-text-primary" :class="{ 'cursor-not-allowed opacity-50': disabled }">
      <span class="font-semibold">{{ label }}</span>
      <span v-if="description" class="text-[13px] text-campus-text-muted">{{ description }}</span>
    </label>
  </div>
</template>
