<script setup lang="ts">
withDefaults(defineProps<{ label?: string; vertical?: boolean }>(), { label: '', vertical: false })
</script>

<template>
  <div v-if="vertical" class="h-full w-px bg-campus-border" role="separator" aria-orientation="vertical" />
  <div v-else class="flex items-center gap-3" role="separator">
    <span class="h-px flex-1 bg-campus-border" />
    <span v-if="label" class="text-[12px] font-medium text-campus-text-muted">{{ label }}</span>
    <span v-if="label" class="h-px flex-1 bg-campus-border" />
  </div>
</template>
