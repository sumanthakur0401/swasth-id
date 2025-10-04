"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useAuth, type UserRole } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState<UserRole>(null)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!selectedRole) {
      setError("Please select a role")
      return
    }

    setIsLoading(true)
    const success = await login(email, password, selectedRole)

    if (!success) {
      setError("Invalid credentials. Use password: password123")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.h1
            className="text-4xl font-bold text-primary mb-2"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            Swasth ID
          </motion.h1>
          <p className="text-muted">Modern Healthcare Platform</p>
        </div>

        <Card className="neumorphic p-8 bg-card rounded-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="role" className="text-sm font-medium text-foreground mb-3 block">
                  Select Role
                </Label>
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedRole("doctor")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedRole === "doctor" ? "border-primary bg-primary/10" : "border-border bg-background"
                    }`}
                  >
                    <div className="text-3xl mb-2">👨‍⚕️</div>
                    <div className="font-semibold text-sm">Doctor</div>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedRole("patient")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedRole === "patient" ? "border-secondary bg-secondary/10" : "border-border bg-background"
                    }`}
                  >
                    <div className="text-3xl mb-2">🧑‍🦰</div>
                    <div className="font-semibold text-sm">Patient</div>
                  </motion.button>
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={selectedRole === "doctor" ? "doctor@swasth.id" : "patient@swasth.id"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 neumorphic-inset"
                  required
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 neumorphic-inset"
                  required
                />
                <p className="text-xs text-muted mt-1">Demo password: password123</p>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 rounded-lg bg-alert/10 border border-alert text-alert text-sm"
              >
                {error}
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-12 font-semibold neumorphic-hover"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </Card>

        <p className="text-center text-sm text-muted mt-6">Secure healthcare access powered by Swasth ID</p>
      </motion.div>
    </div>
  )
}
