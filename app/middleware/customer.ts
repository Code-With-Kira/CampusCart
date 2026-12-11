export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()
  authStore.restore()
  if (authStore.isAuthenticated && authStore.isAdmin) {
    return navigateTo('/admin')
  }
})
