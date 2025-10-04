"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar } from "@/components/ui/calendar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, MapPin, Video, Plus, Filter } from "lucide-react"
import { mockAppointments } from "@/lib/mock-data"
import PatientNavbar from "@/components/patient/navbar"

export default function PatientAppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [filterType, setFilterType] = useState<"all" | "upcoming" | "past">("upcoming")

  // Filter appointments
  const now = new Date()
  const filteredAppointments = mockAppointments.filter((apt) => {
    const aptDate = new Date(apt.date)
    if (filterType === "upcoming") return aptDate >= now
    if (filterType === "past") return aptDate < now
    return true
  })

  const upcomingCount = mockAppointments.filter((apt) => new Date(apt.date) >= now).length
  const pastCount = mockAppointments.filter((apt) => new Date(apt.date) < now).length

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
      <PatientNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Appointments</h1>
          <p className="text-muted-foreground">View and manage your healthcare appointments</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-0 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Upcoming</p>
                <p className="text-2xl font-bold text-primary">{upcomingCount}</p>
              </div>
              <CalendarIcon className="w-10 h-10 text-primary/50" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 border-0 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Completed</p>
                <p className="text-2xl font-bold text-secondary">{pastCount}</p>
              </div>
              <Clock className="w-10 h-10 text-secondary/50" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border-0 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">This Month</p>
                <p className="text-2xl font-bold text-foreground">{mockAppointments.length}</p>
              </div>
              <CalendarIcon className="w-10 h-10 text-muted-foreground/50" />
            </div>
          </Card>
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

              <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-white rounded-xl">
                <Plus className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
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
              {/* Filter Tabs */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex gap-2">
                  <Button
                    variant={filterType === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterType("all")}
                    className="rounded-lg"
                  >
                    All
                  </Button>
                  <Button
                    variant={filterType === "upcoming" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterType("upcoming")}
                    className="rounded-lg"
                  >
                    Upcoming
                  </Button>
                  <Button
                    variant={filterType === "past" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterType("past")}
                    className="rounded-lg"
                  >
                    Past
                  </Button>
                </div>

                <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>

              {/* Appointments List */}
              <div className="space-y-4">
                {filteredAppointments.length === 0 ? (
                  <div className="text-center py-12">
                    <CalendarIcon className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground">No {filterType} appointments</p>
                  </div>
                ) : (
                  filteredAppointments.map((appointment, index) => (
                    <motion.div
                      key={appointment.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card className="p-5 bg-background hover:shadow-md transition-all duration-300 rounded-xl border border-border">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-foreground text-lg mb-1">{appointment.type}</h3>
                            <p className="text-sm text-muted-foreground">Dr. Sarah Johnson</p>
                          </div>
                          <Badge className={`${getStatusColor(appointment.status)} rounded-full px-3`}>
                            {appointment.status}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarIcon className="w-4 h-4 text-primary" />
                            <span>
                              {new Date(appointment.date).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4 text-primary" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span>Swasth Clinic, Mumbai</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Video className="w-4 h-4 text-primary" />
                            <span>In-person visit</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {appointment.status === "scheduled" && (
                            <>
                              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-lg">
                                Join Video Call
                              </Button>
                              <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                                Reschedule
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="rounded-lg text-red-600 hover:text-red-700 bg-transparent"
                              >
                                Cancel
                              </Button>
                            </>
                          )}
                          {appointment.status === "completed" && (
                            <Button size="sm" variant="outline" className="flex-1 rounded-lg bg-transparent">
                              View Details
                            </Button>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
