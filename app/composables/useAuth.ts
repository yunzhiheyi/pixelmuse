interface User {
  id: number
  email: string
  name: string
  role?: string
  credits: number
  trialExpiresAt: number | null
  createdAt?: string
}

export function useAuth() {
  const user = useState<User | null>('auth-user', () => null)
  const loading = ref(false)
  const isLoggedIn = computed(() => !!user.value)

  const credits = computed(() => user.value?.credits ?? 0)

  const trialDaysLeft = computed(() => {
    if (!user.value?.trialExpiresAt) return 0
    const diff = user.value.trialExpiresAt - Date.now()
    return Math.max(0, Math.ceil(diff / (24 * 60 * 60 * 1000)))
  })

  const isTrialActive = computed(() => trialDaysLeft.value > 0)

  async function fetchUser() {
    try {
      const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined
      user.value = await $fetch<User>('/api/auth/me', { headers })
    } catch {
      user.value = null
    }
  }

  async function login(email: string, password: string) {
    loading.value = true
    try {
      user.value = await $fetch<User>('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
    } finally {
      loading.value = false
    }
  }

  async function register(email: string, password: string, name: string, role?: string) {
    loading.value = true
    try {
      user.value = await $fetch<User>('/api/auth/register', {
        method: 'POST',
        body: { email, password, name, role },
      })
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' })
    user.value = null
    navigateTo('/login')
  }

  function updateCredits(newCredits: number) {
    if (user.value) {
      user.value = { ...user.value, credits: newCredits }
    }
  }

  return {
    user,
    loading,
    isLoggedIn,
    credits,
    trialDaysLeft,
    isTrialActive,
    fetchUser,
    login,
    register,
    logout,
    updateCredits,
  }
}
