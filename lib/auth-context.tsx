"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

export type UserRole = "doctor" | "patient" | null

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: UserRole) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data
const mockUsers = {
  doctor: {
    id: "doc-1",
    name: "Dr. Suman Thakur",
    email: "doctor@swasth.id",
    role: "doctor" as UserRole,
    avatar: "/doctor-avatar.png",
  },
  patient: {
    id: "pat-1",
    name: "Manan Tandon",
    email: "patient@swasth.id",
    role: "patient" as UserRole,
    avatar: "/patient-avatar.png",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("swasth-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    // Mock authentication - in production, this would call an API
    if (password === "password123") {
      const userData = role === "doctor" ? mockUsers.doctor : mockUsers.patient
      setUser(userData)
      localStorage.setItem("swasth-user", JSON.stringify(userData))

      // Redirect based on role
      setTimeout(() => {
        router.push(role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard")
      }, 500)

      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("swasth-user")
    router.push("/")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
