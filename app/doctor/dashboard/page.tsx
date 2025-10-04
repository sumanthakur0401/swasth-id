"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"
import { DoctorNavbar } from "@/components/doctor/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { mockPatients, type Patient } from "@/lib/mock-data"
import { Search, QrCode, Calendar, Clock, Activity, Plus, Filter, ArrowUpDown, TrendingUp, Users } from "lucide-react"
import Link from "next/link"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

export default function DoctorDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)

  const filteredPatients = mockPatients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const appointmentTrendData = [
    { day: "Mon", appointments: 12 },
    { day: "Tue", appointments: 15 },
    { day: "Wed", appointments: 8 },
    { day: "Thu", appointments: 14 },
    { day: "Fri", appointments: 18 },
    { day: "Sat", appointments: 6 },
    { day: "Sun", appointments: 4 },
  ]

  const patientConditionsData = [
    { name: "Routine Checkup", value: 45, color: "#7B68EE" },
    { name: "Follow-up", value: 30, color: "#5D9CEC" },
    { name: "Chronic Care", value: 15, color: "#00C4CC" },
    { name: "Emergency", value: 10, color: "#FF6B81" },
  ]

  return (
    <ProtectedRoute allowedRole="doctor">
      <div className="min-h-screen bg-background">
        <DoctorNavbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, Doctor</h1>
            <p className="text-muted-foreground">Here's what's happening with your patients today</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Patient List & Analytics */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Search and Filters */}
              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input
                      placeholder="Search patients..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 neumorphic-inset"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="gap-2 neumorphic-hover bg-transparent">
                      <Filter className="w-4 h-4" />
                      Filter
                    </Button>
                    <Button variant="outline" className="gap-2 neumorphic-hover bg-transparent">
                      <ArrowUpDown className="w-4 h-4" />
                      Sort
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">Weekly Appointments</h3>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    +12% vs last week
                  </Badge>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={appointmentTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" stroke="#6F6F6F" />
                    <YAxis stroke="#6F6F6F" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="appointments" fill="#7B68EE" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Upcoming Appointments */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground">Upcoming Appointments</h2>
                  <Button variant="ghost" size="sm" className="text-primary">
                    View All
                  </Button>
                </div>

                <div className="space-y-4">
                  {filteredPatients.map((patient, index) => (
                    <motion.div
                      key={patient.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="neumorphic-hover p-6 bg-card rounded-2xl cursor-pointer transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-14 h-14 border-2 border-primary">
                              <AvatarImage src={patient.avatar || "/placeholder.svg"} alt={patient.name} />
                              <AvatarFallback className="bg-primary text-primary-foreground">
                                {patient.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>

                            <div>
                              <h3 className="font-semibold text-foreground text-lg">{patient.name}</h3>
                              <div className="flex items-center gap-4 mt-1">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {patient.nextAppointment}
                                </span>
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {patient.appointmentTime}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                              {patient.condition}
                            </Badge>
                            <Link href={`/doctor/patient/${patient.id}`}>
                              <Button size="sm" className="bg-primary hover:bg-primary/90 neumorphic-hover">
                                View Profile
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Quick Actions & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              {/* Quick Actions */}
              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link href="/doctor/scan">
                    <Button variant="outline" className="w-full justify-start gap-3 neumorphic-hover bg-transparent">
                      <QrCode className="w-5 h-5" />
                      Scan Patient QR
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 border-secondary text-secondary neumorphic-hover bg-transparent"
                  >
                    <Plus className="w-5 h-5" />
                    Add New Patient
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-3 neumorphic-hover bg-transparent">
                    <Calendar className="w-5 h-5" />
                    Schedule Appointment
                  </Button>
                </div>
              </Card>

              {/* Today's Stats */}
              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <h3 className="font-semibold text-foreground mb-4">Today's Overview</h3>
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-primary/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Appointments</p>
                        <p className="text-2xl font-bold text-foreground">8</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Activity className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Patients Seen</p>
                        <p className="text-2xl font-bold text-foreground">5</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-accent/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Pending</p>
                        <p className="text-2xl font-bold text-foreground">3</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </Card>

              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Patient Distribution</h3>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={patientConditionsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {patientConditionsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {patientConditionsData.map((condition, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: condition.color }} />
                      <span className="text-xs text-muted-foreground">{condition.name}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Add Widget Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full h-16 rounded-2xl neumorphic bg-card flex items-center justify-center gap-2 text-primary font-semibold hover:bg-primary/5 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Widget
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
