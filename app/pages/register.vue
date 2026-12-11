<script setup lang="ts">
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BasePasswordInput from '~/components/shared/ui/BasePasswordInput.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'

definePageMeta({ layout: 'customer' })

const authStore = useAuthStore()
const route = useRoute()
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const submitted = ref(false)

watch(() => authStore.isAuthenticated, (authenticated) => {
  if (!authenticated) return
  if (authStore.isAdmin) {
    navigateTo('/admin')
  } else {
    const redirect = typeof route.query.redirect === 'string'
      && route.query.redirect.startsWith('/')
      && !route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/'
    navigateTo(redirect)
  }
}, { immediate: true })

async function submit() {
  if (submitted.value) return
  submitted.value = true
  const success = await authStore.register({
    first_name: firstName.value,
    last_name: lastName.value,
    email: email.value,
    password: password.value,
    passwordConfirmation: passwordConfirmation.value
  })
  submitted.value = false
  if (success) {
    const redirect = typeof route.query.redirect === 'string'
      && route.query.redirect.startsWith('/')
      && !route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/'
    await navigateTo(redirect)
  }
}

useHead({ title: 'Create account' })
</script>

<template>
  <div class="mx-auto grid min-h-[calc(100vh-180px)] max-w-lg items-center px-4 py-12 sm:px-6">
    <section class="rounded-campus-xl border border-campus-border bg-campus-surface p-6 shadow-campus-sm sm:p-8">
      <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Customer account</p>
      <h1 class="mt-2 text-[32px] font-bold">Create an account</h1>
      <p class="mt-2 text-[14px] leading-6 text-campus-text-muted">
        Registration is a frontend demonstration for customers only.
      </p>

      <AppAlert v-if="authStore.error" tone="error" title="Registration could not be completed" class="mt-5" dismissible @dismiss="authStore.error = ''">
        {{ authStore.error }}
      </AppAlert>

      <form class="mt-6 grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="submit">
        <BaseInput v-model="firstName" label="First name" name="first_name" autocomplete="given-name" :error="authStore.fieldErrors.firstName" required />
        <BaseInput v-model="lastName" label="Last name" name="last_name" autocomplete="family-name" :error="authStore.fieldErrors.lastName" required />
        <div class="sm:col-span-2">
          <BaseInput v-model="email" label="Email address" type="email" name="email" autocomplete="email" :error="authStore.fieldErrors.email" required />
        </div>
        <div class="sm:col-span-2">
          <BasePasswordInput v-model="password" label="Password" name="password" autocomplete="new-password" :error="authStore.fieldErrors.password" required />
        </div>
        <div class="sm:col-span-2">
          <BasePasswordInput v-model="passwordConfirmation" label="Confirm password" name="password_confirmation" autocomplete="new-password" :error="authStore.fieldErrors.passwordConfirmation" required />
        </div>
        <div class="sm:col-span-2">
          <BaseButton type="submit" size="lg" :loading="authStore.loading" :disabled="submitted" class="w-full">
            Create account
          </BaseButton>
        </div>
      </form>

      <p class="mt-6 text-center text-[13px] text-campus-text-muted">
        Already have an account?
        <NuxtLink
          :to="typeof route.query.redirect === 'string' ? { path: '/login', query: { redirect: route.query.redirect } } : '/login'"
          class="font-bold text-brand-emerald"
        >
          Sign in
        </NuxtLink>
      </p>
    </section>
  </div>
</template>
