"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin" | "super_admin"
  avatar?: string
}

interface AdminContextType {
  user: AdminUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<AdminUser>) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}

interface AdminProviderProps {
  children: ReactNode
}

export function AdminProvider({ children }: AdminProviderProps) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulated authentication - accepts any email/password
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // Accept any email and password - extract name from email
    const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    setUser({
      id: "1",
      email: email,
      name: name || "Admin User",
      role: "super_admin",
    })
    setIsLoading(false)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const updateUser = useCallback((updates: Partial<AdminUser>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null))
  }, [])

  const value: AdminContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateUser,
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}
