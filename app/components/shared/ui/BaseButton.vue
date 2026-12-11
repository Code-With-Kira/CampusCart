<script setup lang="ts">
import { LoaderCircle } from '@lucide/vue'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg'

withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  type: 'button'
})

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-brand-emerald bg-brand-emerald text-white hover:brightness-90',
  secondary: 'border-campus-border bg-campus-surface text-campus-text-primary hover:bg-campus-surface-subtle',
  outline: 'border-brand-emerald bg-transparent text-brand-emerald hover:bg-campus-surface-subtle',
  ghost: 'border-transparent bg-transparent text-brand-emerald hover:bg-campus-surface-subtle',
  destructive: 'border-campus-error bg-campus-error text-white hover:brightness-90'
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-11 min-w-11 px-3 text-[13px] lg:h-9 lg:min-h-0 lg:min-w-0',
  md: 'h-11 px-4 text-[14px]',
  lg: 'h-12 px-5 text-[16px]'
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading"
    class="inline-flex items-center justify-center gap-2 rounded-campus-md border font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info disabled:cursor-not-allowed disabled:opacity-50"
    :class="[variantClasses[variant], sizeClasses[size]]"
  >
    <LoaderCircle v-if="loading" :size="18" class="animate-spin motion-reduce:animate-none" aria-hidden="true" />
    <slot />
  </button>
</template>
