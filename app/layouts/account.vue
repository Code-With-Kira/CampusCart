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
  <div class="min-h-[calc(100vh-72px)]">
    <div class="mx-auto max-w-360 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside class="h-fit rounded-campus-lg border border-campus-border bg-campus-surface p-3 lg:sticky lg:top-24">
          <div class="px-3 py-3">
            <p class="text-[12px] text-campus-text-muted">Signed in as</p>
            <ClientOnly>
              <p class="mt-1 truncate text-[14px] font-bold">
                {{ authStore.user ? `${authStore.user.first_name} ${authStore.user.last_name}` : 'Customer' }}
              </p>
              <template #fallback>
                <p class="mt-1 truncate text-[14px] font-bold">Customer</p>
              </template>
            </ClientOnly>
          </div>
          <nav class="mt-2 grid gap-1" aria-label="Account navigation">
            <NuxtLink
              to="/"
              class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-brand-emerald hover:bg-campus-surface-subtle"
            >
              <ArrowLeft :size="18" aria-hidden="true" />
              Back to Store
            </NuxtLink>
            <NuxtLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold"
              :class="route.path === link.to ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-secondary hover:bg-campus-surface-subtle'"
            >
              <component :is="link.icon" :size="18" aria-hidden="true" />
              {{ link.label }}
            </NuxtLink>
          </nav>
          <button type="button" class="mt-2 flex h-11 w-full items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-campus-error hover:bg-campus-error-subtle" @click="logout">
            <LogOut :size="18" aria-hidden="true" />
            Logout
          </button>
        </aside>
        <main>
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
