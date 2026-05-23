export default defineNuxtRouteMiddleware(async () => {
  const { isLoggedIn, fetchUser } = useAuth()

  if (!isLoggedIn.value) {
    await fetchUser()
  }

  if (!isLoggedIn.value) {
    return navigateTo('/login')
  }
})
