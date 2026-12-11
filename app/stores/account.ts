import { defineStore } from 'pinia'
import { mockRepositories } from '~/services/mockRepositories'
import type { Address } from '~/types/entities'
import {
  isValidEmail,
  normalizeEmail,
  readCredentialRegistry,
  writeCredentialRegistry
} from '~/utils/authCredentials'
import { readStoredValue, writeStoredValue } from '~/utils/storage'

const ACCOUNT_STORAGE_KEY = 'campuscart.account.v1'
const mockAddresses = mockRepositories.account.addresses()
const mockUsers = mockRepositories.authentication.users()

function isAddress(value: unknown): value is Address {
  if (!value || typeof value !== 'object') return false
  const address = value as Partial<Address>
  return Number.isInteger(address.address_id)
    && Number.isInteger(address.user_id)
    && typeof address.address_label === 'string'
    && typeof address.recipient_name === 'string'
    && typeof address.phone_number === 'string'
    && typeof address.barangay === 'string'
    && typeof address.city === 'string'
    && typeof address.is_default === 'boolean'
    && typeof address.created_at === 'string'
}

export const useAccountStore = defineStore('account', () => {
  const authStore = useAuthStore()
  const addresses = ref<Address[]>([])
  const allAddresses = ref<Address[]>(mockAddresses.map(address => ({ ...address })))
  const loading = ref(false)
  const savingProfile = ref(false)
  const error = ref('')

  function persist() {
    writeStoredValue(ACCOUNT_STORAGE_KEY, {
      scope: 'shared',
      addresses: allAddresses.value
    })
  }

  function replaceMockAddresses() {
    mockAddresses.splice(
      0,
      mockAddresses.length,
      ...allAddresses.value.map(address => ({ ...address }))
    )
  }

  function restore() {
    const userId = authStore.user?.user_id
    if (!userId) {
      addresses.value = []
      return
    }

    const stored = readStoredValue(ACCOUNT_STORAGE_KEY)
    const data = stored && typeof stored === 'object'
      ? stored as { scope?: unknown; userId?: unknown; addresses?: unknown }
      : null
    const savedAddresses = Array.isArray(data?.addresses)
      ? data.addresses.filter(isAddress).map(address => ({ ...address }))
      : null

    if (data?.scope === 'shared' && savedAddresses) {
      allAddresses.value = savedAddresses
    } else if (data?.userId === userId && savedAddresses) {
      const merged = mockAddresses
        .filter(address => address.user_id !== userId)
        .map(address => ({ ...address }))
      let nextId = Math.max(0, ...merged.map(address => address.address_id), ...savedAddresses.map(address => address.address_id))
      for (const address of savedAddresses) {
        const existing = merged.find(item => item.address_id === address.address_id)
        if (existing?.user_id === address.user_id) {
          Object.assign(existing, address)
          continue
        }
        if (existing) {
          address.address_id = ++nextId
        }
        merged.push(address)
      }
      allAddresses.value = merged
      persist()
    } else {
      allAddresses.value = mockAddresses.map(address => ({ ...address }))
    }

    replaceMockAddresses()
    addresses.value = allAddresses.value
      .filter(address => address.user_id === userId)
      .map(address => ({ ...address }))
  }

  function loadDemoAddresses() {
    restore()
  }

  async function loadAccount() {
    loading.value = true
    error.value = ''
    await new Promise(resolve => setTimeout(resolve, 180))
    try {
      restore()
    } catch {
      error.value = 'Your account information could not be loaded.'
    } finally {
      loading.value = false
    }
  }

  async function updateProfile(input: { first_name: string; last_name: string; email: string }) {
    if (savingProfile.value) return false
    error.value = ''
    authStore.restore()
    const user = authStore.user
    if (!user || user.role !== 'customer') {
      error.value = 'Only the signed-in customer can update this profile.'
      return false
    }

    if (!input.first_name.trim()) {
      error.value = 'Enter your first name.'
      return false
    }
    if (!input.last_name.trim()) {
      error.value = 'Enter your last name.'
      return false
    }
    const normalizedEmail = normalizeEmail(input.email)
    if (!normalizedEmail) {
      error.value = 'Enter your email address.'
      return false
    }
    if (!isValidEmail(normalizedEmail)) {
      error.value = 'Enter a valid email address.'
      return false
    }
    if (mockUsers.some(other =>
      other.user_id !== user.user_id
      && normalizeEmail(other.email) === normalizedEmail
    )) {
      error.value = 'That email address is already used by another account.'
      return false
    }

    savingProfile.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 180))
      const currentUser = authStore.user
      if (!currentUser || currentUser.user_id !== user.user_id || currentUser.role !== 'customer') {
        error.value = 'Your signed-in account changed. Please reload and try again.'
        return false
      }
      if (mockUsers.some(other =>
        other.user_id !== currentUser.user_id
        && normalizeEmail(other.email) === normalizedEmail
      )) {
        error.value = 'That email address is already used by another account.'
        return false
      }

      const updatedAt = new Date().toISOString()
      Object.assign(currentUser, {
        first_name: input.first_name.trim(),
        last_name: input.last_name.trim(),
        email: normalizedEmail,
        updated_at: updatedAt
      })
      const centralUser = mockUsers.find(item => item.user_id === currentUser.user_id)
      if (centralUser) Object.assign(centralUser, currentUser)

      const registry = readCredentialRegistry()
      const registryUserIndex = registry.users.findIndex(item => item.user_id === currentUser.user_id)
      if (registryUserIndex >= 0) registry.users[registryUserIndex] = { ...currentUser }
      else registry.users.push({ ...currentUser })
      for (const credential of registry.credentials) {
        if (credential.userId === currentUser.user_id) credential.email = normalizedEmail
      }
      writeCredentialRegistry(registry)
      authStore.persist()
      error.value = ''
      return true
    } finally {
      savingProfile.value = false
    }
  }

  function upsertAddress(input: Omit<Address, 'address_id' | 'created_at' | 'user_id'> & { address_id?: number }) {
    const user = authStore.user
    if (!user) return false
    if (
      !input.address_label.trim()
      || !input.recipient_name.trim()
      || !input.phone_number.trim()
      || !input.barangay.trim()
      || !input.city.trim()
    ) {
      error.value = 'Complete all address fields.'
      return false
    }

    if (input.is_default) {
      addresses.value.forEach(address => {
        address.is_default = false
      })
    }

    if (typeof input.address_id === 'number') {
      const index = addresses.value.findIndex(address => address.address_id === input.address_id)
      if (index < 0) return false
      const existing = addresses.value[index]
      if (!existing) return false
      const updated: Address = {
        address_id: existing.address_id,
        user_id: user.user_id,
        address_label: input.address_label.trim(),
        recipient_name: input.recipient_name.trim(),
        phone_number: input.phone_number.trim(),
        barangay: input.barangay.trim(),
        city: input.city.trim(),
        is_default: input.is_default,
        created_at: existing.created_at
      }
      const sharedIndex = allAddresses.value.findIndex(address => address.address_id === updated.address_id)
      if (sharedIndex >= 0) allAddresses.value[sharedIndex] = updated
      addresses.value[index] = updated
    } else {
      const address: Address = {
        address_id: Math.max(0, ...allAddresses.value.map(address => address.address_id)) + 1,
        user_id: user.user_id,
        address_label: input.address_label.trim(),
        recipient_name: input.recipient_name.trim(),
        phone_number: input.phone_number.trim(),
        barangay: input.barangay.trim(),
        city: input.city.trim(),
        is_default: input.is_default,
        created_at: new Date().toISOString()
      }
      allAddresses.value.push(address)
      addresses.value.push({ ...address })
    }

    for (const address of addresses.value) {
      const shared = allAddresses.value.find(item => item.address_id === address.address_id)
      if (shared) shared.is_default = address.is_default
    }
    replaceMockAddresses()
    persist()
    error.value = ''
    return true
  }

  function deleteAddress(addressId: number) {
    const address = addresses.value.find(item => item.address_id === addressId)
    if (!address || !authStore.user || address.user_id !== authStore.user.user_id) return false
    addresses.value = addresses.value.filter(item => item.address_id !== addressId)
    allAddresses.value = allAddresses.value.filter(item => item.address_id !== addressId)
    if (address.is_default && addresses.value[0]) addresses.value[0].is_default = true
    for (const current of addresses.value) {
      const shared = allAddresses.value.find(item => item.address_id === current.address_id)
      if (shared) shared.is_default = current.is_default
    }
    replaceMockAddresses()
    persist()
    return true
  }

  watch(() => authStore.user?.user_id, restore)

  return {
    addresses,
    loading,
    savingProfile,
    error,
    loadAccount,
    loadDemoAddresses,
    updateProfile,
    upsertAddress,
    deleteAddress
  }
})
