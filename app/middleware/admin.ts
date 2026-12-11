export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  authStore.restore()

  if (!authStore.isAuthenticated) {
    return navigateTo({
      path: '/admin/login',
      query: { redirect: to.fullPath }
    })
  }
  if (!authStore.isAdmin) {
    return navigateTo('/')
  }
})
