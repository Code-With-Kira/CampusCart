<script setup lang="ts">
import { ArrowLeft, LogOut, MapPin, Package, UserRound } from '@lucide/vue'

const authStore = useAuthStore()
const route = useRoute()

const links = [
  { label: 'Profile', to: '/account/profile', icon: UserRound },
  { label: 'Addresses', to: '/account/addresses', icon: MapPin },
  { label: 'Orders', to: '/account/orders', icon: Package }
]

async function logout() {
  authStore.logout()
  await navigateTo('/login')
}
</script>

<template>
  <nav class="flex flex-wrap items-center gap-2 border-b border-campus-border pb-4" aria-label="Account navigation">
    <NuxtLink
      to="/"
      class="flex h-11 items-center gap-2 rounded-campus-md px-3 text-[14px] font-semibold text-brand-emerald hover:bg-campus-surface-subtle"
    >
      <ArrowLeft :size="17" aria-hidden="true" />
      Back to Store
    </NuxtLink>
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="flex h-11 items-center gap-2 rounded-campus-md px-3 text-[14px] font-semibold"
      :class="route.path === link.to || route.path.startsWith(`${link.to}/`) ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-secondary hover:bg-campus-surface-subtle'"
    >
      <component :is="link.icon" :size="17" aria-hidden="true" />
      {{ link.label }}
    </NuxtLink>
    <button type="button" class="ml-auto flex h-11 items-center gap-2 rounded-campus-md px-3 text-[14px] font-semibold text-campus-error hover:bg-campus-error-subtle" @click="logout">
      <LogOut :size="17" aria-hidden="true" />
      Logout
    </button>
  </nav>
</template>
