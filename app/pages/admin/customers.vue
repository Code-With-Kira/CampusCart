<script setup lang="ts">
import { Search } from '@lucide/vue'
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import { formatCurrency } from '~/utils/currency'
import type { User } from '~/types/entities'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const search = ref('')
const adminStore = useAdminStore()
const ordersStore = useOrdersStore()
const selected = ref<User | null>(null)
const detailOpen = ref(false)
const ready = ref(false)

onMounted(() => {
  useAuthStore().restore()
  ordersStore.restore()
  ready.value = true
})

const customers = computed(() => {
  const term = search.value.trim().toLowerCase()
  return adminStore.customers.filter(user =>
    !term
    || user.first_name.toLowerCase().includes(term)
    || user.last_name.toLowerCase().includes(term)
    || user.email.toLowerCase().includes(term)
  )
})

function customerOrders(userId: number) {
  return ordersStore.allOrders.filter(order => order.user_id === userId)
}

function openDetails(user: User) {
  selected.value = user
  detailOpen.value = true
}

useHead({ title: 'Admin Customers' })
</script>

<template>
  <div>
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Customer records</p>
    <h1 class="mt-2 text-[32px] font-bold">Customers</h1>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-4 sm:p-5">
      <div class="relative max-w-xl">
        <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
        <input v-model="search" type="search" class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-3 text-[14px]" placeholder="Search customer name or email" aria-label="Search customers">
      </div>
      <p v-if="ready" class="mt-4 text-[13px] text-campus-text-muted">{{ customers.length }} customers</p>
      <p v-else class="mt-4 text-[13px] text-campus-text-muted" aria-live="polite">Loading customers...</p>
      <div v-if="ready" class="mt-4 max-w-full overflow-x-auto">
        <table class="w-full min-w-155 border-collapse text-left text-[13px]">
          <thead>
            <tr class="border-b border-campus-border text-campus-text-muted">
              <th class="py-3 font-semibold">Customer</th>
              <th class="py-3 font-semibold">Email</th>
              <th class="py-3 font-semibold">Status</th>
              <th class="py-3 font-semibold">Orders</th>
              <th class="py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in customers" :key="customer.user_id" class="border-b border-campus-border last:border-0">
              <td class="py-3 font-semibold">{{ customer.first_name }} {{ customer.last_name }}</td>
              <td class="py-3 text-campus-text-muted">{{ customer.email }}</td>
              <td class="py-3"><AppBadge :tone="customer.account_status === 'active' ? 'success' : 'neutral'">{{ customer.account_status }}</AppBadge></td>
              <td class="py-3">{{ customerOrders(customer.user_id).length }}</td>
              <td class="py-3 text-right"><BaseButton variant="secondary" size="sm" @click="openDetails(customer)">Details</BaseButton></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <AppModal v-model:open="detailOpen" :title="selected ? `${selected.first_name} ${selected.last_name}` : 'Customer details'">
      <div v-if="selected" class="grid gap-4 text-[14px]">
        <p><strong>Email:</strong> {{ selected.email }}</p>
        <p><strong>Role:</strong> {{ selected.role }}</p>
        <p><strong>Account status:</strong> {{ selected.account_status }}</p>
        <div>
          <p class="font-bold">Orders</p>
          <div v-if="customerOrders(selected.user_id).length" class="mt-2 grid gap-2">
            <div v-for="order in customerOrders(selected.user_id)" :key="order.order_id" class="flex justify-between border-b border-campus-border pb-2">
              <span>{{ order.order_number }}</span>
              <span class="font-bold">{{ formatCurrency(order.total_amount) }}</span>
            </div>
          </div>
          <p v-else class="mt-2 text-campus-text-muted">No orders are available.</p>
        </div>
      </div>
      <template #footer><BaseButton variant="secondary" @click="detailOpen = false">Close</BaseButton></template>
    </AppModal>
  </div>
</template>
