"use client"

import { motion } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"
import { PatientNavbar } from "@/components/patient/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockPatients } from "@/lib/mock-data"
import { Activity, Heart, Droplets, TrendingUp, TrendingDown, Calendar } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts"

export default function PatientStatistics() {
  const patient = mockPatients[0]

  const weeklyData = [
    { day: "Mon", heartRate: 115, bloodCell: 9200, water: 85, steps: 8500 },
    { day: "Tue", heartRate: 125, bloodCell: 9800, water: 89, steps: 10200 },
    { day: "Wed", heartRate: 118, bloodCell: 9500, water: 82, steps: 7800 },
    { day: "Thu", heartRate: 122, bloodCell: 9700, water: 90, steps: 9500 },
    { day: "Fri", heartRate: 120, bloodCell: 9800, water: 89, steps: 11000 },
    { day: "Sat", heartRate: 117, bloodCell: 9600, water: 88, steps: 12500 },
    { day: "Sun", heartRate: 119, bloodCell: 9400, water: 86, steps: 6200 },
  ]

  const monthlyTrends = [
    { month: "Jan", heartRate: 118, bloodPressure: 120, weight: 75 },
    { month: "Feb", heartRate: 120, bloodPressure: 122, weight: 74.5 },
    { month: "Mar", heartRate: 119, bloodPressure: 119, weight: 74 },
    { month: "Apr", heartRate: 121, bloodPressure: 121, weight: 73.8 },
    { month: "May", heartRate: 120, bloodPressure: 120, weight: 73.5 },
    { month: "Jun", heartRate: 122, bloodPressure: 118, weight: 73 },
  ]

  return (
    <ProtectedRoute allowedRole="patient">
      <div className="min-h-screen bg-background">
        <PatientNavbar />

        <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Health Statistics</h1>
            <p className="text-base text-muted-foreground">Track your health metrics and trends over time</p>
          </motion.div>

          <div className="flex items-center gap-3 mb-8">
            <Button variant="default" className="bg-foreground text-background hover:bg-foreground/90 rounded-xl">
              <Calendar className="w-4 h-4 mr-2" />
              This Week
            </Button>
            <Button variant="outline" className="bg-card border-0 rounded-xl shadow-sm hover:bg-muted/50">
              This Month
            </Button>
            <Button variant="outline" className="bg-card border-0 rounded-xl shadow-sm hover:bg-muted/50">
              This Year
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-semibold">+2%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Avg Heart Rate</p>
                <p className="text-3xl font-bold text-foreground">120 BPM</p>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-destructive" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-semibold">+5%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Avg Blood Cell</p>
                <p className="text-3xl font-bold text-foreground">9600 uL</p>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#00C4CC]/10 flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-[#00C4CC]" />
                  </div>
                  <div className="flex items-center gap-1 text-orange-500">
                    <TrendingDown className="w-4 h-4" />
                    <span className="text-sm font-semibold">-3%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Avg Hydration</p>
                <p className="text-3xl font-bold text-foreground">87%</p>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#5D9CEC]/10 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-[#5D9CEC]" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-semibold">+12%</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Daily Steps</p>
                <p className="text-3xl font-bold text-foreground">9,386</p>
              </Card>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <h2 className="text-xl font-bold text-foreground mb-6">Heart Rate Trends</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="heartRateGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7B68EE" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#7B68EE" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#6F6F6F" />
                    <YAxis stroke="#6F6F6F" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="heartRate"
                      stroke="#7B68EE"
                      strokeWidth={3}
                      fill="url(#heartRateGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <h2 className="text-xl font-bold text-foreground mb-6">Blood Cell Count</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <XAxis dataKey="day" stroke="#6F6F6F" />
                    <YAxis stroke="#6F6F6F" />
                    <Tooltip />
                    <Bar dataKey="bloodCell" fill="#FF6B81" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <h2 className="text-xl font-bold text-foreground mb-6">Monthly Health Overview</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyTrends}>
                    <XAxis dataKey="month" stroke="#6F6F6F" />
                    <YAxis stroke="#6F6F6F" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="heartRate" stroke="#7B68EE" strokeWidth={2} name="Heart Rate" />
                    <Line
                      type="monotone"
                      dataKey="bloodPressure"
                      stroke="#5D9CEC"
                      strokeWidth={2}
                      name="Blood Pressure"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
              <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
                <h2 className="text-xl font-bold text-foreground mb-6">Hydration Levels</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00C4CC" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#00C4CC" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#6F6F6F" />
                    <YAxis stroke="#6F6F6F" />
                    <Tooltip />
                    <Area type="monotone" dataKey="water" stroke="#00C4CC" strokeWidth={3} fill="url(#waterGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
