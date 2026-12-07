"use client"

import * as React from "react"

import { authClient } from "@/lib/auth-client"

export type UserRole = "job-seeker" | "recruiter" | "admin"

export type AuthUser = {
  name: string
  email: string
  role: UserRole
}

type AuthContextValue = {
  user: AuthUser | null
  isPending: boolean
  signOut: () => Promise<void>
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

const ROLES: UserRole[] = ["job-seeker", "recruiter", "admin"]

function parseRole(value: unknown): UserRole {
  return ROLES.includes(value as UserRole) ? (value as UserRole) : "job-seeker"
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data, isPending } = authClient.useSession()
  const sessionUser = data?.user

  const user = React.useMemo<AuthUser | null>(() => {
    if (!sessionUser) {
      return null
    }

    return {
      name: sessionUser.name,
      email: sessionUser.email,
      role: parseRole((sessionUser as { role?: unknown }).role),
    }
  }, [sessionUser])

  const signOut = React.useCallback(async () => {
    await authClient.signOut()
  }, [])

  const value = React.useMemo(
    () => ({ user, isPending, signOut }),
    [user, isPending, signOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
