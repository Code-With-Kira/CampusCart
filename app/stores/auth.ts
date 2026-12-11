import { defineStore } from 'pinia'
import { mockRepositories } from '~/services/mockRepositories'
import type { User } from '~/types/entities'
import { readStoredValue, removeStoredValue, writeStoredValue } from '~/utils/storage'
import {
  createPbkdf2Credential,
  isValidEmail,
  normalizeEmail,
  readCredentialRegistry,
  verifyCredential,
  verifySeedPassword,
  writeCredentialRegistry
} from '~/utils/authCredentials'

const AUTH_STORAGE_KEY = 'campuscart.session.v1'
const AUTH_COOKIE_KEY = 'campuscart_session'
const mockUsers = mockRepositories.authentication.users()

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref('')
  const fieldErrors = ref<{
    firstName?: string
    lastName?: string
    email?: string
    password?: string
    passwordConfirmation?: string
  }>({})
  const sessionCookie = useCookie<number | null>(AUTH_COOKIE_KEY, {
    default: () => null,
    sameSite: 'lax'
  })

  function restore() {
    const credentialRegistry = readCredentialRegistry()
    for (const persistedUser of credentialRegistry.users) {
      const existingUser = mockUsers.find(item => item.user_id === persistedUser.user_id)
      if (!existingUser) {
        mockUsers.push({ ...persistedUser })
      } else if (
        existingUser.role === 'customer'
        && persistedUser.role === 'customer'
        && typeof persistedUser.first_name === 'string'
        && typeof persistedUser.last_name === 'string'
        && isValidEmail(normalizeEmail(persistedUser.email))
      ) {
        Object.assign(existingUser, {
          first_name: persistedUser.first_name,
          last_name: persistedUser.last_name,
          email: normalizeEmail(persistedUser.email),
          updated_at: persistedUser.updated_at
        })
      }
    }
    const stored = readStoredValue(AUTH_STORAGE_KEY)
    const storedData = stored && typeof stored === 'object'
      ? stored as { userId?: unknown; user?: User }
      : null

    if (sessionCookie.value) {
      const cookieUserId = Number(sessionCookie.value)
      const foundByCookie = Number.isInteger(cookieUserId)
        ? mockUsers.find(item => item.user_id === cookieUserId)
        : null
      if (foundByCookie) {
        if (foundByCookie.account_status !== 'active') {
          logout()
          return
        }
        user.value = { ...foundByCookie }
        return
      }
      if (storedData?.user && storedData.user.user_id === cookieUserId) {
        user.value = { ...storedData.user }
        if (!mockUsers.some(item => item.user_id === storedData.user!.user_id)) {
          mockUsers.push({ ...storedData.user })
        }
        return
      }
    }

    if (storedData?.user) {
      const found = mockUsers.find(item => item.user_id === storedData.user!.user_id)
      if (!found || found.account_status !== 'active') {
        logout()
        return
      }
      user.value = { ...found }
      return
    }
    if (typeof storedData?.userId !== 'number') return
    const found = mockUsers.find(item => item.user_id === storedData.userId)
    if (found && found.account_status === 'active') user.value = { ...found }
    else logout()
  }

  function persist() {
    if (user.value) {
      sessionCookie.value = user.value.user_id
      writeStoredValue(AUTH_STORAGE_KEY, {
        userId: user.value.user_id,
        user: user.value
      })
    } else {
      sessionCookie.value = null
      removeStoredValue(AUTH_STORAGE_KEY)
    }
  }

  async function login(email: string, password: string) {
    loading.value = true
    error.value = ''
    fieldErrors.value = {}
    await new Promise(resolve => setTimeout(resolve, 220))
    const normalizedEmail = normalizeEmail(email)
    if (!normalizedEmail) {
      fieldErrors.value.email = 'Enter your email address.'
    } else if (!isValidEmail(normalizedEmail)) {
      fieldErrors.value.email = 'Enter a valid email address.'
    }
    if (!password) {
      fieldErrors.value.password = 'Enter your password.'
    } else if (password.length < 6) {
      fieldErrors.value.password = 'Password must be at least six characters.'
    }
    if (Object.keys(fieldErrors.value).length) {
      loading.value = false
      return false
    }
    const found = mockUsers.find(
      item => normalizeEmail(item.email) === normalizedEmail
    )
    if (!found) {
      fieldErrors.value.email = 'No account uses this email address.'
      loading.value = false
      return false
    }
    if (found.account_status !== 'active') {
      error.value = 'This account is unavailable.'
      loading.value = false
      return false
    }
    if (found.role !== 'customer') {
      error.value = 'Administrator access is not available in the customer account area.'
      loading.value = false
      return false
    }
    const seeded = verifySeedPassword(normalizedEmail, password, found.user_id)
    let credentialMatches = seeded
    if (!seeded) {
      const registry = readCredentialRegistry()
      const credential = registry.credentials.find(
        item => item.userId === found.user_id && normalizeEmail(item.email) === normalizedEmail
      )
      if (credential) {
        credentialMatches = await verifyCredential(password, credential)
        if (credentialMatches && (!('version' in credential) || credential.version !== 2)) {
          try {
            const migrated = await createPbkdf2Credential(found.user_id, normalizedEmail, password)
            const index = registry.credentials.findIndex(
              item => item.userId === found.user_id && normalizeEmail(item.email) === normalizedEmail
            )
            if (index >= 0) registry.credentials[index] = migrated
            writeCredentialRegistry(registry)
          } catch {
            // Preserve legacy compatibility if browser PBKDF2 migration is unavailable.
          }
        }
      }
    }
    if (!credentialMatches) {
      fieldErrors.value.password = 'The email or password is incorrect.'
      loading.value = false
      return false
    }
    user.value = { ...found }
    persist()
    loading.value = false
    return true
  }

  async function loginAdmin(email: string, password: string) {
    loading.value = true
    error.value = ''
    fieldErrors.value = {}
    await new Promise(resolve => setTimeout(resolve, 220))
    const normalizedEmail = normalizeEmail(email)
    if (!normalizedEmail) {
      fieldErrors.value.email = 'Enter the administrator email address.'
    } else if (!isValidEmail(normalizedEmail)) {
      fieldErrors.value.email = 'Enter a valid email address.'
    }
    if (!password) {
      fieldErrors.value.password = 'Enter the administrator password.'
    } else if (password.length < 6) {
      fieldErrors.value.password = 'Password must be at least six characters.'
    }
    if (Object.keys(fieldErrors.value).length) {
      loading.value = false
      return false
    }
    const found = mockUsers.find(
      item => normalizeEmail(item.email) === normalizedEmail
    )
    if (!found) {
      fieldErrors.value.email = 'No administrator account uses this email address.'
      loading.value = false
      return false
    }
    if (found.role !== 'administrator' || found.account_status !== 'active') {
      error.value = 'Use valid administrator credentials to enter the admin area.'
      loading.value = false
      return false
    }
    if (!verifySeedPassword(normalizedEmail, password, found.user_id)) {
      fieldErrors.value.password = 'The administrator email or password is incorrect.'
      loading.value = false
      return false
    }
    user.value = { ...found }
    persist()
    loading.value = false
    return true
  }

  async function register(input: {
    first_name: string
    last_name: string
    email: string
    password: string
    passwordConfirmation: string
  }) {
    loading.value = true
    error.value = ''
    fieldErrors.value = {}
    await new Promise(resolve => setTimeout(resolve, 220))
    const normalizedEmail = normalizeEmail(input.email)
    if (!input.first_name.trim()) {
      fieldErrors.value.firstName = 'Enter your first name.'
    }
    if (!input.last_name.trim()) {
      fieldErrors.value.lastName = 'Enter your last name.'
    }
    if (!normalizedEmail) {
      fieldErrors.value.email = 'Enter your email address.'
    } else if (!isValidEmail(normalizedEmail)) {
      fieldErrors.value.email = 'Enter a valid email address.'
    }
    if (!input.password) {
      fieldErrors.value.password = 'Create a password.'
    } else if (input.password.length < 6) {
      fieldErrors.value.password = 'Password must be at least six characters.'
    }
    if (!input.passwordConfirmation) {
      fieldErrors.value.passwordConfirmation = 'Confirm your password.'
    } else if (input.password !== input.passwordConfirmation) {
      fieldErrors.value.passwordConfirmation = 'Passwords do not match.'
    }
    if (Object.keys(fieldErrors.value).length || error.value) {
      loading.value = false
      return false
    }
    if (mockUsers.some(item => item.email.toLowerCase() === normalizedEmail)) {
      error.value = 'An account with this email already exists in the frontend demonstration.'
      loading.value = false
      return false
    }
    const now = new Date().toISOString()
    let credential
    try {
      credential = await createPbkdf2Credential(
        Math.max(...mockUsers.map(item => item.user_id)) + 1,
        normalizedEmail,
        input.password
      )
    } catch {
      error.value = 'Secure browser credential storage is unavailable.'
      loading.value = false
      return false
    }
    const created: User = {
      user_id: Math.max(...mockUsers.map(item => item.user_id)) + 1,
      first_name: input.first_name.trim(),
      last_name: input.last_name.trim(),
      email: normalizedEmail,
      password_hash: credential.derivedHash,
      role: 'customer',
      account_status: 'active',
      created_at: now,
      updated_at: now
    }
    mockUsers.push(created)
    const registry = readCredentialRegistry()
    registry.credentials.push({
      ...credential,
      userId: created.user_id
    })
    registry.users.push({ ...created })
    writeCredentialRegistry(registry)
    user.value = { ...created }
    persist()
    loading.value = false
    return true
  }

  function logout() {
    user.value = null
    persist()
  }

  restore()

  return {
    user,
    loading,
    error,
    fieldErrors,
    isAuthenticated: computed(() => user.value !== null),
    isAdmin: computed(() => user.value?.role === 'administrator'),
    isCustomer: computed(() => user.value?.role === 'customer'),
    restore,
    login,
    loginAdmin,
    register,
    logout,
    persist
  }
})
