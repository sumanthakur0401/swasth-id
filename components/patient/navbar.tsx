"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Bell,
  MessageSquare,
  LayoutDashboard,
  BarChart3,
  Calendar,
  Users,
  Settings,
  QrCode,
  LogOut,
  ChevronDown,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

export function PatientNavbar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const navItems = [
    { name: "Dashboard", href: "/patient/dashboard", icon: LayoutDashboard },
    { name: "Statistics", href: "/patient/statistics", icon: BarChart3 },
    { name: "My QR", href: "/patient/qr", icon: QrCode },
    { name: "Schedule", href: "/patient/appointments", icon: Calendar },
    { name: "Doctors", href: "/patient/doctors", icon: Users },
    { name: "Settings", href: "/patient/settings", icon: Settings },
  ]

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-card border-b border-border/50"
    >
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/patient/dashboard">
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">S</span>
                </div>
                <span className="text-xl font-bold text-foreground">Swasth ID</span>
              </motion.div>
            </Link>

            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.name} href={item.href}>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`gap-2 rounded-xl ${
                          isActive
                            ? "bg-foreground text-background hover:bg-foreground/90"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                      </Button>
                    </motion.div>
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-card hover:bg-muted/50 flex items-center justify-center transition-colors border border-border/50"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-card hover:bg-muted/50 flex items-center justify-center transition-colors border border-border/50"
            >
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
            </motion.button>

            <div className="relative pl-4 border-l border-border/50">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3"
              >
                <Avatar className="w-10 h-10 border-2 border-secondary">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                  <AvatarFallback className="bg-secondary text-secondary-foreground">
                    {user?.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-foreground leading-none mb-1">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">Patient</p>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground transition-transform ${
                    showProfileMenu ? "rotate-180" : ""
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {showProfileMenu && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-40"
                      onClick={() => setShowProfileMenu(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-card border border-border/50 rounded-xl shadow-lg z-50 overflow-hidden"
                    >
                      <button
                        onClick={() => {
                          setShowProfileMenu(false)
                          logout()
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default PatientNavbar
