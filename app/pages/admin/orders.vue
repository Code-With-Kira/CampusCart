<script setup lang="ts">
import { Eye, Search } from '@lucide/vue'
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import BaseSelect from '~/components/shared/ui/BaseSelect.vue'
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppPagination from '~/components/shared/navigation/AppPagination.vue'
import { formatCurrency } from '~/utils/currency'
import type { Order } from '~/types/entities'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const adminStore = useAdminStore()
const ordersStore = useOrdersStore()
const search = ref('')
const statusFilter = ref('')
const selected = ref<Order | null>(null)
const detailOpen = ref(false)
const statusOpen = ref(false)
const nextStatus = ref('')
const remarks = ref('')
const message = ref('')
const ready = ref(false)
const page = ref(1)
const pageSize = 10

const statusOptions = [
  { label: 'All statuses', value: '' },
  { label: 'placed', value: 'placed' },
  { label: 'processing', value: 'processing' },
  { label: 'shipped', value: 'shipped' },
  { label: 'completed', value: 'completed' }
]

onMounted(async () => {
  await ordersStore.loadOrders()
  await adminStore.loadAdminRecords()
  ready.value = true
})

const filteredOrders = computed(() => {
  if (!ready.value) return []
  const term = search.value.trim().toLowerCase()
  return ordersStore.allOrders.filter(order => {
    const matchesText = !term
      || order.order_number.toLowerCase().includes(term)
      || String(order.order_id).includes(term)
    const matchesStatus = !statusFilter.value || order.order_status === statusFilter.value
    return matchesText && matchesStatus
  }).sort((a, b) => b.placed_at.localeCompare(a.placed_at))
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredOrders.value.length / pageSize))
)
const paginatedOrders = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredOrders.value.slice(start, start + pageSize)
})

watch([search, statusFilter], () => {
  page.value = 1
})
watch(totalPages, (value) => {
  if (page.value > value) page.value = value
})

function statusTone(status: string) {
  if (status === 'completed') return 'success'
  if (status === 'processing' || status === 'shipped') return 'info'
  if (status === 'placed') return 'warning'
  return 'neutral'
}

function openDetails(order: Order) {
  selected.value = order
  detailOpen.value = true
}

function openStatus(order: Order) {
  selected.value = order
  nextStatus.value = order.order_status
  remarks.value = ''
  statusOpen.value = true
}

function saveStatus() {
  if (!selected.value || !nextStatus.value) return
  if (adminStore.updateOrderStatus(selected.value.order_id, nextStatus.value, remarks.value)) {
    message.value = `Order ${selected.value.order_number} status updated.`
    statusOpen.value = false
  }
}

const selectedItems = computed(() =>
  selected.value
    ? ordersStore.orderItems.filter(item => item.order_id === selected.value?.order_id)
    : []
)

const selectedAddress = computed(() =>
  selected.value
    ? ordersStore.orderAddresses.find(address => address.order_id === selected.value?.order_id) ?? null
    : null
)

const selectedPayment = computed(() =>
  selected.value
    ? ordersStore.payments.find(payment => payment.order_id === selected.value?.order_id) ?? null
    : null
)

useHead({ title: 'Admin Orders' })
</script>

<template>
  <div>
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Order management</p>
    <h1 class="mt-2 text-[32px] font-bold">Orders</h1>

    <AppAlert v-if="message" tone="success" title="Order updated" class="mt-6" dismissible @dismiss="message = ''">
      {{ message }}
    </AppAlert>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-4 sm:p-5">
      <div class="grid gap-3 md:grid-cols-[1fr_220px]">
        <div class="relative">
          <Search :size="18" class="pointer-events-none absolute left-3 top-3.5 text-campus-text-muted" aria-hidden="true" />
          <input v-model="search" type="search" class="h-11 w-full rounded-campus-md border border-campus-border bg-campus-surface pl-10 pr-3 text-[14px]" placeholder="Search order number or ID" aria-label="Search orders">
        </div>
        <div v-if="filteredOrders.length && totalPages > 1" class="mt-6 flex justify-center">
          <AppPagination v-model:page="page" :total-pages="totalPages" />
        </div>
        <BaseSelect v-model="statusFilter" label="" aria-label="Filter orders by status" :options="statusOptions" />
      </div>

      <p class="mt-4 text-[13px] text-campus-text-muted">{{ filteredOrders.length }} orders</p>
      <div class="mt-4 max-w-full overflow-x-auto">
        <table class="w-full min-w-180 border-collapse text-left text-[13px]">
          <thead>
            <tr class="border-b border-campus-border text-campus-text-muted">
              <th class="py-3 font-semibold">Order</th>
              <th class="py-3 font-semibold">Status</th>
              <th class="py-3 font-semibold">Placed</th>
              <th class="py-3 font-semibold">Total</th>
              <th class="py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in paginatedOrders" :key="order.order_id" class="border-b border-campus-border last:border-0">
              <td class="py-3 font-semibold">{{ order.order_number }}</td>
              <td class="py-3"><AppBadge :tone="statusTone(order.order_status)">{{ order.order_status }}</AppBadge></td>
              <td class="py-3 text-campus-text-muted">{{ order.placed_at.slice(0, 10) }}</td>
              <td class="py-3 font-bold">{{ formatCurrency(order.total_amount) }}</td>
              <td class="py-3">
                <div class="flex justify-end gap-1">
                  <button type="button" class="flex h-11 w-11 items-center justify-center rounded-campus-md text-campus-text-muted hover:bg-campus-surface-subtle" :aria-label="`View ${order.order_number}`" @click="openDetails(order)">
                    <Eye :size="18" aria-hidden="true" />
                  </button>
                  <BaseButton variant="secondary" size="sm" @click="openStatus(order)">Status</BaseButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <AppModal v-model:open="detailOpen" :title="selected?.order_number ?? 'Order details'">
      <div v-if="selected" class="grid gap-5">
        <div>
          <h3 class="text-[16px] font-bold">Order items</h3>
          <div class="mt-3 grid gap-2">
            <div v-for="item in selectedItems" :key="item.order_item_id" class="flex justify-between gap-4 border-b border-campus-border pb-2 text-[13px] last:border-0">
              <p>{{ item.product_name }} × {{ item.quantity }}</p>
              <p class="font-bold">{{ formatCurrency(item.subtotal) }}</p>
            </div>
          </div>
        </div>
        <div v-if="selectedAddress" class="grid gap-1 text-[13px]">
          <p class="font-bold">Delivery address</p>
          <p>{{ selectedAddress.recipient_name }} · {{ selectedAddress.phone_number }}</p>
          <p>{{ selectedAddress.barangay }}, {{ selectedAddress.city }}</p>
        </div>
        <div v-if="selectedPayment" class="grid gap-1 text-[13px]">
          <p class="font-bold">Payment</p>
          <p>{{ selectedPayment.payment_method }} · {{ selectedPayment.payment_status }}</p>
          <p>{{ formatCurrency(selectedPayment.amount) }}</p>
        </div>
        <dl class="grid gap-2 border-t border-campus-border pt-4 text-[14px]">
          <div class="flex justify-between"><dt>Subtotal</dt><dd class="font-bold">{{ formatCurrency(selected.subtotal) }}</dd></div>
          <div class="flex justify-between"><dt>Shipping</dt><dd class="font-bold">{{ formatCurrency(selected.shipping_fee) }}</dd></div>
          <div class="flex justify-between text-[18px]"><dt class="font-bold">Total</dt><dd class="font-bold">{{ formatCurrency(selected.total_amount) }}</dd></div>
        </dl>
      </div>
      <template #footer>
        <BaseButton variant="secondary" @click="detailOpen = false">Close</BaseButton>
      </template>
    </AppModal>

    <AppModal v-model:open="statusOpen" title="Update order status" :description="selected ? `Update ${selected.order_number}.` : undefined">
      <BaseSelect v-model="nextStatus" label="Status" :options="statusOptions.slice(1)" required />
      <BaseInput v-model="remarks" label="Remarks" name="remarks" placeholder="Optional status note" class="mt-4" />
      <template #footer>
        <BaseButton variant="secondary" @click="statusOpen = false">Cancel</BaseButton>
        <BaseButton @click="saveStatus">Save status</BaseButton>
      </template>
    </AppModal>
  </div>
</template>
