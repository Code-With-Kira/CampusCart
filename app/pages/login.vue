<script setup lang="ts">
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BasePasswordInput from '~/components/shared/ui/BasePasswordInput.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'

definePageMeta({ layout: 'customer' })

const authStore = useAuthStore()
const route = useRoute()
const email = ref('mikaela.santos@example.edu')
const password = ref('campus')
const submitted = ref(false)

watch(() => authStore.isAuthenticated, (authenticated) => {
  if (!authenticated) return
  if (authStore.isAdmin) {
    navigateTo('/admin')
    return
  }
  const redirect = typeof route.query.redirect === 'string'
    && route.query.redirect.startsWith('/')
    && !route.query.redirect.startsWith('/admin')
    ? route.query.redirect
    : '/'
  navigateTo(redirect)
}, { immediate: true })

async function submit() {
  if (submitted.value) return
  submitted.value = true
  const success = await authStore.login(email.value, password.value)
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

useHead({ title: 'Login' })
</script>

<template>
  <div class="mx-auto grid min-h-[calc(100vh-180px)] max-w-md items-center px-4 py-12 sm:px-6">
    <section class="rounded-campus-xl border border-campus-border bg-campus-surface p-6 shadow-campus-sm sm:p-8">
      <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Customer account</p>
      <h1 class="mt-2 text-[32px] font-bold">Sign in</h1>
      <p class="mt-2 text-[14px] leading-6 text-campus-text-muted">
        This is a frontend demonstration. No real account or authentication server is used.
      </p>

      <AppAlert v-if="authStore.error" tone="error" title="Sign-in could not be completed" class="mt-5" dismissible @dismiss="authStore.error = ''">
        {{ authStore.error }}
      </AppAlert>

      <form method="post" class="mt-6 grid gap-4" novalidate @submit.prevent="submit">
        <BaseInput v-model="email" label="Email address" type="email" name="email" autocomplete="email" :error="authStore.fieldErrors.email" required />
        <BasePasswordInput v-model="password" label="Password" name="password" autocomplete="current-password" :error="authStore.fieldErrors.password" required />
        <BaseButton type="submit" size="lg" :loading="authStore.loading" :disabled="submitted" class="mt-2 w-full">
          Sign in
        </BaseButton>
      </form>

      <p class="mt-6 text-center text-[13px] text-campus-text-muted">
        New to CampusCart?
        <NuxtLink
          :to="typeof route.query.redirect === 'string' ? { path: '/register', query: { redirect: route.query.redirect } } : '/register'"
          class="font-bold text-brand-emerald"
        >
          Create an account
        </NuxtLink>
      </p>
    </section>
  </div>
</template>
