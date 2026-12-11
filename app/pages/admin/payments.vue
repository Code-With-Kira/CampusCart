<script setup lang="ts">
import AppBadge from '~/components/shared/ui/AppBadge.vue'
import BaseSelect from '~/components/shared/ui/BaseSelect.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppModal from '~/components/shared/feedback/AppModal.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import { formatCurrency } from '~/utils/currency'
import type { Payment } from '~/types/entities'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const adminStore = useAdminStore()
const ordersStore = useOrdersStore()
const search = ref('')
const statusFilter = ref('')
const selected = ref<Payment | null>(null)
const detailOpen = ref(false)
const statusOpen = ref(false)
const nextStatus = ref('')
const message = ref('')
const ready = ref(false)

onMounted(async () => {
  await adminStore.loadAdminRecords()
  ready.value = true
})

const statusOptions = [
  { label: 'All statuses', value: '' },
  { label: 'pending', value: 'pending' },
  { label: 'paid', value: 'paid' }
]

const filteredPayments = computed(() => {
  if (!ready.value) return []
  const term = search.value.trim().toLowerCase()
  return adminStore.payments.filter(payment => {
    const order = ordersStore.allOrders.find(item => item.order_id === payment.order_id)
    const matchesText = !term
      || payment.payment_reference.toLowerCase().includes(term)
      || String(payment.payment_id).includes(term)
      || order?.order_number.toLowerCase().includes(term)
    const matchesStatus = !statusFilter.value || payment.payment_status === statusFilter.value
    return matchesText && matchesStatus
  })
})

function relatedOrder(payment: Payment) {
  return ordersStore.allOrders.find(order => order.order_id === payment.order_id) ?? null
}

function relatedCustomer(payment: Payment) {
  const order = relatedOrder(payment)
  return order ? adminStore.customers.find(user => user.user_id === order.user_id) ?? null : null
}

function openDetails(payment: Payment) {
  selected.value = payment
  detailOpen.value = true
}

function openStatus(payment: Payment) {
  selected.value = payment
  nextStatus.value = payment.payment_status
  statusOpen.value = true
}

function saveStatus() {
  if (!selected.value || !nextStatus.value) return
  if (adminStore.updatePaymentStatus(selected.value.payment_id, nextStatus.value)) {
    message.value = 'Payment record status updated.'
    statusOpen.value = false
  }
}

useHead({ title: 'Admin Payments' })
</script>

<template>
  <div>
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Payment records</p>
    <h1 class="mt-2 text-[32px] font-bold">Payments</h1>
    <AppAlert v-if="message" tone="success" title="Payment updated" class="mt-6" dismissible @dismiss="message = ''">{{ message }}</AppAlert>

    <section class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-4 sm:p-5">
      <div class="grid gap-3 md:grid-cols-[1fr_220px]">
        <input v-model="search" type="search" class="h-11 rounded-campus-md border border-campus-border bg-campus-surface px-3 text-[14px]" placeholder="Search reference or order" aria-label="Search payments">
        <BaseSelect v-model="statusFilter" label="" aria-label="Filter payment status" :options="statusOptions" />
      </div>
      <p class="mt-4 text-[13px] text-campus-text-muted">{{ filteredPayments.length }} payment records</p>
      <div class="mt-4 max-w-full overflow-x-auto">
        <table class="w-full min-w-180 border-collapse text-left text-[13px]">
          <thead>
            <tr class="border-b border-campus-border text-campus-text-muted">
              <th class="py-3 font-semibold">Reference</th>
              <th class="py-3 font-semibold">Order</th>
              <th class="py-3 font-semibold">Customer</th>
              <th class="py-3 font-semibold">Amount</th>
              <th class="py-3 font-semibold">Status</th>
              <th class="py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="payment in filteredPayments" :key="payment.payment_id" class="border-b border-campus-border last:border-0">
              <td class="py-3 font-semibold">{{ payment.payment_reference }}</td>
              <td class="py-3">{{ relatedOrder(payment)?.order_number ?? `Order ${payment.order_id}` }}</td>
              <td class="py-3">{{ relatedCustomer(payment)?.first_name }} {{ relatedCustomer(payment)?.last_name }}</td>
              <td class="py-3 font-bold">{{ formatCurrency(payment.amount) }}</td>
              <td class="py-3"><AppBadge :tone="payment.payment_status === 'paid' ? 'success' : 'warning'">{{ payment.payment_status }}</AppBadge></td>
              <td class="py-3">
                <div class="flex justify-end gap-2">
                  <BaseButton variant="secondary" size="sm" @click="openDetails(payment)">Details</BaseButton>
                  <BaseButton size="sm" @click="openStatus(payment)">Status</BaseButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <AppModal v-model:open="detailOpen" :title="selected?.payment_reference ?? 'Payment details'">
      <div v-if="selected" class="grid gap-3 text-[14px]">
        <p><strong>Order:</strong> {{ relatedOrder(selected)?.order_number ?? selected.order_id }}</p>
        <p><strong>Customer:</strong> {{ relatedCustomer(selected)?.first_name }} {{ relatedCustomer(selected)?.last_name }}</p>
        <p><strong>Payment method:</strong> {{ selected.payment_method }}</p>
        <p><strong>Status:</strong> {{ selected.payment_status }}</p>
        <p><strong>Amount:</strong> {{ formatCurrency(selected.amount) }}</p>
        <p><strong>Reference:</strong> {{ selected.payment_reference }}</p>
        <p class="text-[12px] text-campus-text-muted">This is a frontend demonstration payment record.</p>
      </div>
      <template #footer><BaseButton variant="secondary" @click="detailOpen = false">Close</BaseButton></template>
    </AppModal>

    <AppModal v-model:open="statusOpen" title="Update payment status">
      <BaseSelect v-model="nextStatus" label="Status" :options="statusOptions.slice(1)" required />
      <template #footer>
        <BaseButton variant="secondary" @click="statusOpen = false">Cancel</BaseButton>
        <BaseButton @click="saveStatus">Save status</BaseButton>
      </template>
    </AppModal>
  </div>
</template>
