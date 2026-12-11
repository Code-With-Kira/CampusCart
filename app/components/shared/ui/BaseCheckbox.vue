<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue?: boolean; label: string; description?: string; disabled?: boolean; required?: boolean; name?: string; ariaLabel?: string; error?: string; id?: string }>(), {
  modelValue: false, description: '', disabled: false, required: false, name: undefined, ariaLabel: '', error: '', id: ''
})
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const checkboxId = computed(() => props.id || `checkbox-${useId()}`)
const describedBy = computed(() => props.error ? `${checkboxId.value}-error` : props.description ? `${checkboxId.value}-description` : undefined)
</script>

<template>
  <div class="grid gap-1">
    <div class="flex items-start gap-3">
      <input
        :id="checkboxId"
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        :required="required"
        :name="name"
        :aria-label="ariaLabel || undefined"
        :aria-invalid="Boolean(error)"
        :aria-describedby="describedBy"
        class="mt-0.5 h-5 w-5 rounded-campus-sm border-campus-border text-brand-emerald accent-brand-emerald focus:ring-2 focus:ring-campus-info"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      >
      <label :for="checkboxId" class="grid gap-1 text-[14px] text-campus-text-primary" :class="{ 'cursor-not-allowed opacity-50': disabled }">
        <span class="font-semibold">{{ label }}</span>
        <span v-if="description" :id="`${checkboxId}-description`" class="text-[13px] text-campus-text-muted">{{ description }}</span>
      </label>
    </div>
    <p v-if="error" :id="`${checkboxId}-error`" class="text-[13px] text-campus-error">{{ error }}</p>
  </div>
</template>
