<script setup lang="ts">
import { Menu, ShoppingCart, UserRound, X } from '@lucide/vue'
import CustomerLogo from '~/components/customer/layout/CustomerLogo.vue'

const cartStore = useCartStore()
const authStore = useAuthStore()
const catalogStore = useCatalogStore()
const mobileOpen = ref(false)

onMounted(() => {
  catalogStore.restoreCatalog()
  cartStore.loadCart()
})

const primaryLinks = [
  { label: 'Shop', to: '/products' },
  { label: 'Categories', to: '/products' },
  { label: 'Campus Essentials', to: '/products?category=1' }
]

watch(() => useRoute().fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <div class="min-h-screen bg-campus-background text-campus-text-primary">
    <header class="sticky top-0 z-40 border-b border-white/10 bg-brand-emerald text-white">
      <div class="mx-auto flex h-18 max-w-360 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div class="[&_.text-inherit]:text-white"><CustomerLogo /></div>

        <nav class="ml-4 hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <NuxtLink
            v-for="link in primaryLinks"
            :key="link.label"
            :to="link.to"
            class="rounded-campus-md px-3 py-2 text-[14px] font-semibold text-white/85 hover:bg-white/10 hover:text-white"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <div class="ml-auto flex items-center gap-1">
          <ClientOnly>
            <NuxtLink
              :to="authStore.isAuthenticated ? '/account/profile' : '/login'"
              class="flex h-11 w-11 items-center justify-center rounded-campus-md text-white hover:bg-white/10"
              :aria-label="authStore.isAuthenticated ? 'Open account' : 'Login'"
            >
              <UserRound :size="20" aria-hidden="true" />
            </NuxtLink>
            <template #fallback>
              <NuxtLink to="/login" class="flex h-11 w-11 items-center justify-center rounded-campus-md text-white hover:bg-white/10" aria-label="Login">
                <UserRound :size="20" aria-hidden="true" />
              </NuxtLink>
            </template>
          </ClientOnly>
          <NuxtLink
            to="/cart"
            class="relative flex h-11 items-center gap-2 rounded-campus-md px-3 text-white hover:bg-white/10"
            aria-label="Open shopping cart"
          >
            <ShoppingCart :size="20" aria-hidden="true" />
            <span class="hidden text-[14px] font-semibold sm:inline">Cart</span>
            <span class="flex min-h-5 min-w-5 items-center justify-center rounded-campus-full bg-brand-gold px-1.5 text-[11px] font-bold text-brand-emerald">
              {{ cartStore.itemCount }}
            </span>
          </NuxtLink>
          <button
            type="button"
            class="flex h-11 w-11 items-center justify-center rounded-campus-md text-white hover:bg-white/10 lg:hidden"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" :size="22" aria-hidden="true" />
            <Menu v-else :size="22" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        v-if="mobileOpen"
        id="mobile-navigation"
        class="border-t border-white/10 px-4 py-3 lg:hidden"
        aria-label="Mobile navigation"
      >
        <NuxtLink
          v-for="link in primaryLinks"
          :key="link.label"
          :to="link.to"
          class="block rounded-campus-md px-3 py-3 text-[14px] font-semibold text-white/90 hover:bg-white/10"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="border-t border-campus-border bg-campus-surface">
      <div class="mx-auto grid max-w-360 gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 items-center justify-center rounded-campus-md bg-brand-emerald text-brand-gold">
              <ShoppingCart :size="18" aria-hidden="true" />
            </span>
            <span class="text-[18px] font-bold">CampusCart</span>
          </div>
          <p class="mt-3 max-w-sm text-[14px] text-campus-text-muted">
            Campus essentials for everyday study, organization, and campus life.
          </p>
        </div>
        <nav aria-label="Footer shopping links">
          <h2 class="text-[14px] font-bold">Shopping</h2>
          <div class="mt-3 grid gap-2 text-[14px] text-campus-text-secondary">
            <NuxtLink to="/products" class="hover:text-brand-emerald">Browse products</NuxtLink>
            <NuxtLink to="/cart" class="hover:text-brand-emerald">Shopping cart</NuxtLink>
          </div>
        </nav>
        <div>
          <h2 class="text-[14px] font-bold">Demonstration notice</h2>
          <p class="mt-3 text-[13px] leading-6 text-campus-text-muted">
            CampusCart uses simulated products and checkout operations. No real payment or transaction is processed.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
