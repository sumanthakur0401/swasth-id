"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar } from "@/components/ui/calendar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, User, Plus, Filter, Search } from "lucide-react"
import { mockAppointments, mockPatients } from "@/lib/mock-data"
import DoctorNavbar from "@/components/doctor/navbar"
import Link from "next/link"

export default function DoctorSchedulePage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [viewMode, setViewMode] = useState<"day" | "week">("day")

  // Filter appointments for selected date
  const selectedDateStr = selectedDate?.toISOString().split("T")[0]
  const dayAppointments = mockAppointments.filter((apt) => apt.date === selectedDateStr)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-700"
      case "completed":
        return "bg-green-100 text-green-700"
      case "cancelled":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DoctorNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Schedule</h1>
          <p className="text-muted-foreground">Manage your appointments and availability</p>
        </motion.div>

        {/* Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-4 mb-6"
        >
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search appointments..."
                className="w-full pl-10 pr-4 py-2 bg-card border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl">
            <Plus className="w-4 h-4 mr-2" />
            New Appointment
          </Button>

          <Button variant="outline" className="rounded-xl bg-transparent">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card className="p-6 bg-card shadow-lg rounded-2xl border-0">
              <h2 className="text-lg font-semibold text-foreground mb-4">Calendar</h2>
              <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-xl" />

              {/* Quick Stats */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-xl">
                  <span className="text-sm text-foreground">Today's Appointments</span>
                  <span className="font-semibold text-primary">{dayAppointments.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-xl">
                  <span className="text-sm text-foreground">This Week</span>
                  <span className="font-semibold text-secondary">12</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Appointments List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="p-6 bg-card shadow-lg rounded-2xl border-0">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">
                  Appointments for{" "}
                  {selectedDate?.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </h2>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "day" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("day")}
                    className="rounded-lg"
                  >
                    Day
                  </Button>
                  <Button
                    variant={viewMode === "week" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("week")}
                    className="rounded-lg"
                  >
                    Week
                  </Button>
                </div>
              </div>

              {dayAppointments.length === 0 ? (
                <div className="text-center py-12">
                  <CalendarIcon className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-muted-foreground">No appointments scheduled for this date</p>
                  <Button className="mt-4 bg-primary hover:bg-primary/90 text-white rounded-xl">
                    <Plus className="w-4 h-4 mr-2" />
                    Schedule Appointment
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {dayAppointments.map((appointment, index) => {
                    const patient = mockPatients.find((p) => p.id === appointment.patientId)

                    return (
                      <motion.div
                        key={appointment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <Link href={`/doctor/patient/${appointment.patientId}`}>
                          <Card className="p-4 bg-background hover:shadow-md transition-all duration-300 rounded-xl border border-border cursor-pointer group">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                                <User className="w-6 h-6 text-primary" />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                      {appointment.patientName}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">{appointment.type}</p>
                                  </div>
                                  <Badge className={`${getStatusColor(appointment.status)} rounded-full px-3`}>
                                    {appointment.status}
                                  </Badge>
                                </div>

                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {appointment.time}
                                  </div>
                                  {patient && (
                                    <>
                                      <div className="flex items-center gap-1">
                                        <span>Age: {patient.age}</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span>Last Visit: {patient.lastVisit}</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          </Card>
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
