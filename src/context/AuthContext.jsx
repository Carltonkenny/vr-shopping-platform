import { createContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '@/services/supabaseClient'
import { signIn as authSignIn, signUp as authSignUp, signOut as authSignOut, getSession, getUserRole } from '@/services/authService'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchRole = useCallback(async (userId) => {
    try {
      const profile = await getUserRole(userId)
      setRole(profile.role)
    } catch {
      setRole('user')
    }
  }, [])

  useEffect(() => {
    let mounted = true

    async function initAuth() {
      try {
        const session = await getSession()
        if (session && mounted) {
          setUser(session.user)
          await fetchRole(session.user.id)
        }
      } catch {
        // session not found is expected
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    initAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return

      if (session) {
        setUser(session.user)
        await fetchRole(session.user.id)
      } else {
        setUser(null)
        setRole(null)
      }
      setIsLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [fetchRole])

  const signIn = useCallback(async (email, password) => {
    const data = await authSignIn(email, password)
    setUser(data.user)
    await fetchRole(data.user.id)
    return data
  }, [fetchRole])

  const signUp = useCallback(async (email, password, displayName) => {
    const data = await authSignUp(email, password, displayName)
    setUser(data.user)
    setRole('user')
    return data
  }, [])

  const signOut = useCallback(async () => {
    await authSignOut()
    setUser(null)
    setRole(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, role, isLoading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}
