<script setup lang="ts">
import { ShoppingCart } from '@lucide/vue'
</script>

<template>
  <NuxtLink to="/" class="flex items-center gap-3" aria-label="CampusCart home">
    <span class="flex h-10 w-10 items-center justify-center rounded-campus-md bg-brand-gold text-brand-emerald">
      <ShoppingCart :size="22" aria-hidden="true" />
    </span>
    <span class="text-[18px] font-bold text-inherit">CampusCart</span>
  </NuxtLink>
</template>
