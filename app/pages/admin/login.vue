<script setup lang="ts">
import BaseInput from '~/components/shared/ui/BaseInput.vue'
import BasePasswordInput from '~/components/shared/ui/BasePasswordInput.vue'
import BaseButton from '~/components/shared/ui/BaseButton.vue'
import AppAlert from '~/components/shared/feedback/AppAlert.vue'

const authStore = useAuthStore()
const route = useRoute()
const email = ref('admin@example.edu')
const password = ref('campus123')
const submitted = ref(false)

watch(() => authStore.isAuthenticated, (authenticated) => {
  if (!authenticated) return
  if (authStore.isAdmin) {
    navigateTo('/admin')
  } else {
    navigateTo('/')
  }
}, { immediate: true })

async function submit() {
  if (submitted.value) return
  submitted.value = true
  const success = await authStore.loginAdmin(email.value, password.value)
  submitted.value = false
  if (success) {
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/admin'
    await navigateTo(redirect)
  }
}

useHead({ title: 'Administrator Login' })
</script>

<template>
  <div class="grid min-h-screen place-items-center bg-brand-emerald px-4 py-12">
    <section class="w-full max-w-md rounded-campus-xl border border-white/10 bg-campus-surface p-6 shadow-campus-lg sm:p-8">
      <p class="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-green">Administration</p>
      <h1 class="mt-2 text-[32px] font-bold text-campus-text-primary">Administrator sign in</h1>
      <p class="mt-2 text-[14px] leading-6 text-campus-text-muted">
        This login is for the existing frontend demonstration administrator account.
      </p>

      <AppAlert v-if="authStore.error" tone="error" title="Administrator sign-in failed" class="mt-5" dismissible @dismiss="authStore.error = ''">
        {{ authStore.error }}
      </AppAlert>

      <form method="post" class="mt-6 grid gap-4" novalidate @submit.prevent="submit">
        <BaseInput v-model="email" label="Email address" type="email" name="email" autocomplete="username" :error="authStore.fieldErrors.email" required />
        <BasePasswordInput v-model="password" label="Password" name="password" autocomplete="current-password" :error="authStore.fieldErrors.password" required />
        <BaseButton type="submit" size="lg" :loading="authStore.loading" :disabled="submitted" class="mt-2 w-full">
          Sign in to administration
        </BaseButton>
      </form>
    </section>
  </div>
</template>
