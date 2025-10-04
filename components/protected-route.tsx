"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth, type UserRole } from "@/lib/auth-context"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRole: UserRole
}

export function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/login")
      } else if (user.role !== allowedRole) {
        router.push(user.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard")
      }
    }
  }, [user, isLoading, allowedRole, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary text-xl font-semibold">Loading...</div>
      </div>
    )
  }

  if (!user || user.role !== allowedRole) {
    return null
  }

  return <>{children}</>
}
