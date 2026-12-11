<script setup lang="ts">
import { LayoutDashboard, LogOut, Menu, Package, Shapes, Store, Warehouse, ShoppingBag, CreditCard, UsersRound, ChartNoAxesColumnIncreasing, X } from '@lucide/vue'

const authStore = useAuthStore()
const catalogStore = useCatalogStore()
const route = useRoute()
const mobileOpen = ref(false)

function isAdminRouteActive(path: string) {
  if (path === '/admin') return route.path === path
  return route.path === path || route.path.startsWith(`${path}/`)
}

onMounted(() => {
  catalogStore.restoreCatalog()
})

async function logout() {
  authStore.logout()
  await navigateTo('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-campus-background text-campus-text-primary">
    <aside class="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-brand-emerald/20 bg-brand-emerald text-white lg:flex">
      <div class="flex h-18 items-center px-6">
        <NuxtLink to="/admin" class="flex items-center gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-campus-md bg-brand-gold text-brand-emerald">
            <Store :size="20" aria-hidden="true" />
          </span>
          <div>
            <p class="text-[16px] font-bold">CampusCart</p>
            <p class="text-[11px] text-white/70">Administrator</p>
          </div>
        </NuxtLink>
      </div>

      <nav class="grid gap-1 px-3 py-4" aria-label="Administrator navigation">
        <NuxtLink to="/admin" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin') ? 'page' : undefined">
          <LayoutDashboard :size="18" aria-hidden="true" />
          Dashboard
        </NuxtLink>
        <NuxtLink to="/admin/products" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/products') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/products') ? 'page' : undefined">
          <Package :size="18" aria-hidden="true" />
          Products
        </NuxtLink>
        <NuxtLink to="/admin/categories" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/categories') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/categories') ? 'page' : undefined">
          <Shapes :size="18" aria-hidden="true" />
          Categories
        </NuxtLink>
        <NuxtLink to="/admin/inventory" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/inventory') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/inventory') ? 'page' : undefined">
          <Warehouse :size="18" aria-hidden="true" />
          Inventory
        </NuxtLink>
        <NuxtLink to="/admin/orders" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/orders') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/orders') ? 'page' : undefined">
          <ShoppingBag :size="18" aria-hidden="true" />
          Orders
        </NuxtLink>
        <NuxtLink to="/admin/payments" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/payments') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/payments') ? 'page' : undefined">
          <CreditCard :size="18" aria-hidden="true" />
          Payments
        </NuxtLink>
        <NuxtLink to="/admin/customers" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/customers') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/customers') ? 'page' : undefined">
          <UsersRound :size="18" aria-hidden="true" />
          Customers
        </NuxtLink>
        <NuxtLink to="/admin/reports" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/85 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" :class="isAdminRouteActive('/admin/reports') ? 'bg-white/15 text-white' : ''" :aria-current="isAdminRouteActive('/admin/reports') ? 'page' : undefined">
          <ChartNoAxesColumnIncreasing :size="18" aria-hidden="true" />
          Reports
        </NuxtLink>
      </nav>

      <div class="mt-auto border-t border-white/10 p-4">
        <div class="mb-3 px-2">
          <p class="text-[12px] text-white/60">Signed in as</p>
          <p class="mt-1 truncate text-[14px] font-semibold">
            {{ authStore.user?.first_name ?? 'Administrator' }} {{ authStore.user?.last_name ?? '' }}
          </p>
        </div>
        <button type="button" class="flex h-11 w-full items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-white/90 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-emerald" @click="logout">
          <LogOut :size="18" aria-hidden="true" />
          Logout
        </button>
      </div>
    </aside>

    <div class="lg:pl-64">
      <header class="sticky top-0 z-40 flex h-18 items-center border-b border-campus-border bg-campus-surface px-4 sm:px-6 lg:px-8">
        <button type="button" class="mr-3 flex h-11 w-11 items-center justify-center rounded-campus-md border border-campus-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info lg:hidden" :aria-expanded="mobileOpen" aria-controls="admin-mobile-navigation" aria-label="Toggle administrator navigation" @click="mobileOpen = !mobileOpen">
          <X v-if="mobileOpen" :size="20" aria-hidden="true" />
          <Menu v-else :size="20" aria-hidden="true" />
        </button>
        <div>
          <p class="text-[12px] text-campus-text-muted">CampusCart Admin</p>
          <p class="text-[14px] font-bold">Administration</p>
        </div>
        <NuxtLink to="/" class="ml-auto flex h-11 items-center gap-2 rounded-campus-md border border-campus-border px-3 text-[13px] font-bold text-brand-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info">
          <Store :size="17" aria-hidden="true" />
          <span class="hidden sm:inline">View store</span>
        </NuxtLink>
      </header>

      <nav v-if="mobileOpen" id="admin-mobile-navigation" class="border-b border-campus-border bg-campus-surface px-4 py-3 lg:hidden" aria-label="Mobile administrator navigation">
        <NuxtLink to="/admin" class="flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin') ? 'page' : undefined" @click="mobileOpen = false">
          <LayoutDashboard :size="18" aria-hidden="true" />
          Dashboard
        </NuxtLink>
        <NuxtLink to="/admin/products" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/products') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/products') ? 'page' : undefined" @click="mobileOpen = false">
          <Package :size="18" aria-hidden="true" />
          Products
        </NuxtLink>
        <NuxtLink to="/admin/categories" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/categories') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/categories') ? 'page' : undefined" @click="mobileOpen = false">
          <Shapes :size="18" aria-hidden="true" />
          Categories
        </NuxtLink>
        <NuxtLink to="/admin/inventory" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/inventory') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/inventory') ? 'page' : undefined" @click="mobileOpen = false">
          <Warehouse :size="18" aria-hidden="true" />
          Inventory
        </NuxtLink>
        <NuxtLink to="/admin/orders" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/orders') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/orders') ? 'page' : undefined" @click="mobileOpen = false">
          <ShoppingBag :size="18" aria-hidden="true" />
          Orders
        </NuxtLink>
        <NuxtLink to="/admin/payments" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/payments') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/payments') ? 'page' : undefined" @click="mobileOpen = false">
          <CreditCard :size="18" aria-hidden="true" />
          Payments
        </NuxtLink>
        <NuxtLink to="/admin/customers" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/customers') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/customers') ? 'page' : undefined" @click="mobileOpen = false">
          <UsersRound :size="18" aria-hidden="true" />
          Customers
        </NuxtLink>
        <NuxtLink to="/admin/reports" class="mt-1 flex h-11 items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" :class="isAdminRouteActive('/admin/reports') ? 'bg-campus-surface-subtle text-brand-emerald' : 'text-campus-text-primary hover:bg-campus-surface-subtle'" :aria-current="isAdminRouteActive('/admin/reports') ? 'page' : undefined" @click="mobileOpen = false">
          <ChartNoAxesColumnIncreasing :size="18" aria-hidden="true" />
          Reports
        </NuxtLink>
        <button type="button" class="mt-2 flex h-11 w-full items-center gap-3 rounded-campus-md px-3 text-[14px] font-semibold text-campus-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info" @click="logout">
          <LogOut :size="18" aria-hidden="true" />
          Logout
        </button>
      </nav>

      <main class="mx-auto max-w-360 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <slot />
      </main>
    </div>
  </div>
</template>
