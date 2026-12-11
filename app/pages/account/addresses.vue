<script setup lang="ts">
import { MapPin, Pencil, Plus, Trash2 } from '@lucide/vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import ConfirmDialog from '~/components/shared/feedback/ConfirmDialog.vue'
import EmptyState from '~/components/shared/feedback/EmptyState.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import AccountNav from '~/components/customer/account/AccountNav.vue'
import type { Address } from '~/types/entities'

definePageMeta({
  middleware: ['auth', 'customer']
})

const accountStore = useAccountStore()
const authStore = useAuthStore()
const editingId = ref<number | null>(null)
const formOpen = ref(false)
const deleteDialogOpen = ref(false)
const deleting = ref(false)
const addressToDelete = ref<Address | null>(null)
const deleteError = ref('')
const focusHeadingAfterDelete = ref(false)
const addressesHeading = ref<HTMLHeadingElement | null>(null)
const success = ref('')
const addressLabel = ref('')
const recipientName = ref('')
const phoneNumber = ref('')
const barangay = ref('')
const city = ref('')
const isDefault = ref(false)

onMounted(() => {
  authStore.restore()
  if (!authStore.isAuthenticated) {
    navigateTo('/login?redirect=/account/addresses')
    return
  }
  accountStore.loadAccount()
})

function openCreate() {
  editingId.value = null
  addressLabel.value = ''
  recipientName.value = ''
  phoneNumber.value = ''
  barangay.value = ''
  city.value = ''
  isDefault.value = accountStore.addresses.length === 0
  formOpen.value = true
  success.value = ''
}

function openEdit(addressId: number) {
  const address = accountStore.addresses.find(item => item.address_id === addressId)
  if (!address) return
  editingId.value = address.address_id
  addressLabel.value = address.address_label
  recipientName.value = address.recipient_name
  phoneNumber.value = address.phone_number
  barangay.value = address.barangay
  city.value = address.city
  isDefault.value = address.is_default
  formOpen.value = true
  success.value = ''
}

function saveAddress() {
  const saved = accountStore.upsertAddress({
    address_id: editingId.value ?? undefined,
    address_label: addressLabel.value,
    recipient_name: recipientName.value,
    phone_number: phoneNumber.value,
    barangay: barangay.value,
    city: city.value,
    is_default: isDefault.value,
  })
  if (saved) {
    success.value = editingId.value ? 'Address updated.' : 'Address added.'
    formOpen.value = false
  }
}

function setDefault(addressId: number) {
  const address = accountStore.addresses.find(item => item.address_id === addressId)
  if (!address) return
  if (accountStore.upsertAddress({
    address_id: address.address_id,
    address_label: address.address_label,
    recipient_name: address.recipient_name,
    phone_number: address.phone_number,
    barangay: address.barangay,
    city: address.city,
    is_default: true,
  })) {
    success.value = 'Default address updated.'
  }
}

function openDelete(address: Address) {
  if (deleting.value || address.user_id !== authStore.user?.user_id) return
  addressToDelete.value = address
  deleteError.value = ''
  deleteDialogOpen.value = true
}

function updateDeleteDialog(open: boolean) {
  deleteDialogOpen.value = open
  if (!open && !deleting.value) {
    addressToDelete.value = null
    deleteError.value = ''
  }
}

async function confirmAddressDeletion() {
  if (deleting.value || !addressToDelete.value) return
  deleting.value = true
  deleteError.value = ''
  try {
    const deleted = accountStore.deleteAddress(addressToDelete.value.address_id)
    if (!deleted) {
      deleteError.value = 'This address is no longer available in your account. No address was deleted.'
      return
    }
    success.value = 'Address deleted.'
    focusHeadingAfterDelete.value = true
    deleteDialogOpen.value = false
    addressToDelete.value = null
  } finally {
    deleting.value = false
  }
}

function onDeleteDialogClosed() {
  if (!focusHeadingAfterDelete.value) return
  focusHeadingAfterDelete.value = false
  addressesHeading.value?.focus()
}

useHead({ title: 'Addresses' })
</script>

<template>
  <ClientOnly>
  <div>
    <AccountNav />
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">My account</p>
        <h1 ref="addressesHeading" tabindex="-1" class="mt-2 text-[32px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-campus-info">Saved addresses</h1>
      </div>
      <BaseButton @click="openCreate">
        <Plus :size="18" aria-hidden="true" />
        Add address
      </BaseButton>
    </div>

    <AppAlert v-if="success" tone="success" title="Address updated" class="mt-6" dismissible @dismiss="success = ''">
      {{ success }}
    </AppAlert>
    <AppAlert v-if="accountStore.error" tone="error" title="Address could not be saved" class="mt-6" dismissible @dismiss="accountStore.error = ''">
      {{ accountStore.error }}
    </AppAlert>

    <form v-if="formOpen" class="mt-6 rounded-campus-lg border border-campus-border bg-campus-surface p-5 sm:p-6" @submit.prevent="saveAddress">
      <h2 class="text-[20px] font-bold">{{ editingId ? 'Edit address' : 'Add address' }}</h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-2">
        <BaseInput v-model="addressLabel" label="Address label" name="address_label" required />
        <BaseInput v-model="recipientName" label="Recipient name" name="recipient_name" required />
        <BaseInput v-model="phoneNumber" label="Phone number" name="phone_number" required />
        <BaseInput v-model="barangay" label="Barangay" name="barangay" required />
        <BaseInput v-model="city" label="City" name="city" required />
      </div>
      <label class="mt-4 flex items-center gap-3 text-[14px] font-semibold">
        <input v-model="isDefault" type="checkbox" class="h-5 w-5 accent-brand-emerald">
        Set as default address
      </label>
      <div class="mt-5 flex flex-wrap gap-3">
        <BaseButton type="submit">{{ editingId ? 'Save changes' : 'Add address' }}</BaseButton>
        <BaseButton type="button" variant="secondary" @click="formOpen = false">Cancel</BaseButton>
      </div>
    </form>

    <EmptyState
      v-if="!formOpen && accountStore.addresses.length === 0"
      title="No saved addresses"
      description="Add an address for faster checkout."
    >
      <BaseButton @click="openCreate">Add address</BaseButton>
    </EmptyState>

    <div v-else-if="accountStore.addresses.length" class="mt-6 grid gap-4 md:grid-cols-2">
      <article v-for="address in accountStore.addresses" :key="address.address_id" class="rounded-campus-lg border border-campus-border bg-campus-surface p-5">
        <div class="flex items-start justify-between gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-campus-full bg-campus-surface-subtle text-brand-emerald">
            <MapPin :size="18" aria-hidden="true" />
          </span>
          <span v-if="address.is_default" class="rounded-campus-full bg-campus-success-subtle px-2.5 py-1 text-[12px] font-bold text-campus-success">Default</span>
        </div>
        <h2 class="mt-4 text-[16px] font-bold">{{ address.address_label }}</h2>
        <p class="mt-2 text-[14px] font-semibold">{{ address.recipient_name }}</p>
        <p class="mt-1 text-[13px] leading-5 text-campus-text-secondary">{{ address.barangay }}, {{ address.city }}</p>
        <p class="mt-1 text-[13px] text-campus-text-muted">{{ address.phone_number }}</p>
        <div class="mt-5 flex flex-wrap gap-2">
          <BaseButton variant="secondary" size="sm" @click="openEdit(address.address_id)">
            <Pencil :size="15" aria-hidden="true" /> Edit
          </BaseButton>
          <BaseButton v-if="!address.is_default" variant="outline" size="sm" @click="setDefault(address.address_id)">Set default</BaseButton>
          <BaseButton variant="ghost" size="sm" @click="openDelete(address)">
            <Trash2 :size="15" aria-hidden="true" /> Delete
          </BaseButton>
        </div>
      </article>
    </div>
  </div>
  <ConfirmDialog
    :open="deleteDialogOpen"
    title="Delete saved address?"
    :description="addressToDelete ? `Delete ${addressToDelete.address_label} from your saved addresses?` : ''"
    confirm-label="Delete address"
    :loading="deleting"
    warning-text="This action cannot be undone. It removes only this address from your account."
    @update:open="updateDeleteDialog"
    @closed="onDeleteDialogClosed"
    @confirm="confirmAddressDeletion"
    @cancel="addressToDelete = null"
  >
    <AppAlert v-if="deleteError" tone="error" title="Address could not be deleted" dismissible @dismiss="deleteError = ''">
      {{ deleteError }}
    </AppAlert>
  </ConfirmDialog>
  <template #fallback>
    <div class="min-h-80" aria-hidden="true" />
  </template>
  </ClientOnly>
</template>
