<script setup lang="ts">
import { CircleAlert } from '@lucide/vue'
withDefaults(defineProps<{ title: string; description?: string }>(), { description: '' })
</script>

<template>
  <section class="grid justify-items-center rounded-campus-lg border border-campus-error bg-campus-error-subtle px-6 py-10 text-center" role="alert">
    <CircleAlert :size="28" class="mb-4 text-campus-error" aria-hidden="true" />
    <h2 class="mb-2 text-[20px] font-semibold text-campus-text-primary">{{ title }}</h2>
    <p v-if="description" class="mb-5 max-w-md text-[14px] text-campus-text-secondary">{{ description }}</p>
    <slot />
  </section>
</template>
