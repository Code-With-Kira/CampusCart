<script setup lang="ts">
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'
import AccountNav from '~/components/customer/account/AccountNav.vue'

definePageMeta({
  middleware: ['auth', 'customer']
})

const authStore = useAuthStore()
const accountStore = useAccountStore()
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const success = ref('')

onMounted(() => {
  authStore.restore()
  if (!authStore.isAuthenticated) {
    navigateTo('/login?redirect=/account/profile')
    return
  }
  if (authStore.user) {
    firstName.value = authStore.user.first_name
    lastName.value = authStore.user.last_name
    email.value = authStore.user.email
  }
})

watch(() => authStore.user, (user) => {
  if (!user) return
  firstName.value = user.first_name
  lastName.value = user.last_name
  email.value = user.email
}, { deep: true })

async function saveProfile() {
  if (accountStore.savingProfile) return
  success.value = ''
  if (await accountStore.updateProfile({
    first_name: firstName.value,
    last_name: lastName.value,
    email: email.value
  })) {
    success.value = 'Profile changes saved.'
  }
}

useHead({ title: 'Profile' })
</script>

<template>
  <ClientOnly>
  <div>
    <AccountNav />
    <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">My account</p>
    <h1 class="mt-2 text-[32px] font-bold">Profile</h1>

    <AppAlert v-if="success" tone="success" title="Profile saved" class="mt-6" dismissible @dismiss="success = ''">
      {{ success }}
    </AppAlert>
    <AppAlert v-if="accountStore.error" tone="error" title="Profile could not be saved" class="mt-6" dismissible @dismiss="accountStore.error = ''">
      {{ accountStore.error }}
    </AppAlert>

    <form class="mt-6 max-w-2xl rounded-campus-lg border border-campus-border bg-campus-surface p-5 sm:p-6" novalidate @submit.prevent="saveProfile">
      <div class="grid gap-4 sm:grid-cols-2">
        <BaseInput v-model="firstName" label="First name" name="first_name" autocomplete="given-name" required />
        <BaseInput v-model="lastName" label="Last name" name="last_name" autocomplete="family-name" required />
        <div class="sm:col-span-2">
          <BaseInput v-model="email" label="Email address" type="email" name="email" autocomplete="email" required />
        </div>
      </div>
      <BaseButton type="submit" size="lg" class="mt-6" :loading="accountStore.savingProfile">Save changes</BaseButton>
    </form>
  </div>
  <template #fallback>
    <div class="min-h-80" aria-hidden="true" />
  </template>
  </ClientOnly>
</template>
