<script setup lang="ts">
import BaseButton from '~/components/shared/ui/BaseButton.vue'

const props = defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
  }
}>()

const statusCode = computed(() => props.error?.statusCode ?? 404)
const message = computed(() =>
  statusCode.value === 404
    ? 'The page or resource you requested could not be found.'
    : 'CampusCart could not complete this request.'
)

useHead({
  title: statusCode.value === 404 ? 'Page not found' : 'CampusCart error'
})
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-campus-background px-4 py-12 text-campus-text-primary">
    <section class="w-full max-w-lg rounded-campus-xl border border-campus-border bg-campus-surface p-6 text-center shadow-campus-md sm:p-8">
      <p class="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-green">CampusCart</p>
      <h1 class="mt-3 text-[40px] font-bold">{{ statusCode }}</h1>
      <p class="mt-3 text-[18px] font-bold">{{ statusCode === 404 ? 'Page not found' : 'Something went wrong' }}</p>
      <p class="mt-3 text-[14px] leading-6 text-campus-text-muted">{{ message }}</p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <NuxtLink to="/"><BaseButton>Back to storefront</BaseButton></NuxtLink>
        <NuxtLink to="/products"><BaseButton variant="secondary">Browse products</BaseButton></NuxtLink>
      </div>
    </section>
  </main>
</template>
