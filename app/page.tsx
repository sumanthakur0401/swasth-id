"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Heart, QrCode, Calendar, Activity, Shield, Zap, Users, ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export default function LandingPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  // If user is logged in, redirect to dashboard
  if (user) {
    router.push(user.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard")
    return null
  }

  const features = [
    {
      icon: QrCode,
      title: "QR-Based Identity",
      description: "Secure, instant access to medical records with a simple scan",
    },
    {
      icon: Activity,
      title: "Health Tracking",
      description: "Monitor vitals, sleep, steps, and more in real-time",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Book and manage appointments with ease",
    },
    {
      icon: Shield,
      title: "Data Security",
      description: "Bank-level encryption protects your sensitive health data",
    },
    {
      icon: Users,
      title: "Doctor Network",
      description: "Connect with verified healthcare professionals",
    },
    {
      icon: Zap,
      title: "Instant Updates",
      description: "Real-time notifications for appointments and health alerts",
    },
  ]

  const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "1000+", label: "Doctors" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Support" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">Swasth ID</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.push("/login")}>
              Log in
            </Button>
            <Button onClick={() => router.push("/login")} className="gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                The Future of Healthcare
              </motion.div>
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
                Your Health,{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Simplified
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
                Swasth ID revolutionizes healthcare management with secure QR-based identity, real-time health tracking,
                and seamless doctor-patient connectivity.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" onClick={() => router.push("/login")} className="gap-2 text-lg px-8 py-6">
                  Start Free Trial <ArrowRight className="w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                  Watch Demo
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="relative rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 backdrop-blur-sm border border-border/50">
                <div className="bg-card rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Activity className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Health Dashboard</h3>
                      <p className="text-sm text-muted-foreground">Real-time monitoring</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Heart Rate", value: "72 BPM", trend: "+2%" },
                      { label: "Steps", value: "8,432", trend: "+15%" },
                      { label: "Sleep", value: "7.5h", trend: "+0.5h" },
                      { label: "Calories", value: "1,850", trend: "-120" },
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + i * 0.1 }}
                        className="bg-muted/50 rounded-xl p-4"
                      >
                        <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold mb-1">{stat.value}</p>
                        <p className="text-xs text-accent">{stat.trend}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-accent/20 blur-2xl"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-primary/20 blur-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl lg:text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Everything you need for better health
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to make healthcare management effortless and secure
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">Ready to transform your healthcare?</h2>
              <p className="text-xl mb-8 opacity-90">Join thousands of users managing their health smarter</p>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => router.push("/login")}
                className="gap-2 text-lg px-8 py-6"
              >
                Get Started Now <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 Swasth ID. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
