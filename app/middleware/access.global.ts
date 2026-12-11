export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  authStore.restore()

  if (to.path === '/login' || to.path === '/register') {
    if (authStore.isAdmin) return navigateTo('/admin')
    if (authStore.isCustomer) return navigateTo('/')
    return
  }

  if (to.path === '/admin/login') {
    if (authStore.isAdmin) return navigateTo('/admin')
    if (authStore.isCustomer) return navigateTo('/')
    return
  }

  if (to.path === '/admin' || to.path.startsWith('/admin/')) {
    if (!authStore.isAuthenticated) {
      return navigateTo({
        path: '/admin/login',
        query: { redirect: to.fullPath }
      })
    }
    if (!authStore.isAdmin) return navigateTo('/')
    return
  }

  const isCustomerRoute =
    to.path === '/'
    || to.path === '/products'
    || to.path.startsWith('/products/')
    || to.path === '/cart'
    || to.path === '/checkout'
    || to.path.startsWith('/checkout/')
    || to.path === '/account'
    || to.path.startsWith('/account/')

  if (!isCustomerRoute) return

  if (!authStore.isAuthenticated) {
    return navigateTo({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  }
  if (!authStore.isCustomer) return navigateTo('/admin')
})
