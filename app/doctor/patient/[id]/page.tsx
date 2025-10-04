"use client"

import { use } from "react"
import { motion } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"
import { DoctorNavbar } from "@/components/doctor/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { mockPatients } from "@/lib/mock-data"
import { ArrowLeft, Heart, Droplets, Activity, FileText, Pill, Plus } from "lucide-react"
import Link from "next/link"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function PatientProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const patient = mockPatients.find((p) => p.id === resolvedParams.id)

  if (!patient) {
    return (
      <ProtectedRoute allowedRole="doctor">
        <div className="min-h-screen bg-background">
          <DoctorNavbar />
          <div className="max-w-7xl mx-auto px-4 py-8">
            <p>Patient not found</p>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRole="doctor">
      <div className="min-h-screen bg-background">
        <DoctorNavbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/doctor/dashboard">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>

          {/* Patient Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="neumorphic p-6 bg-card rounded-2xl mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <Avatar className="w-20 h-20 border-4 border-primary">
                    <AvatarImage src={patient.avatar || "/placeholder.svg"} alt={patient.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                      {patient.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h1 className="text-3xl font-bold text-foreground">{patient.name}</h1>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-muted-foreground">
                        {patient.age} years • {patient.gender}
                      </span>
                      <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                        ID: {patient.id}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="bg-primary hover:bg-primary/90 neumorphic-hover gap-2">
                    <Plus className="w-4 h-4" />
                    New Prescription
                  </Button>
                  <Button variant="outline" className="neumorphic-hover gap-2 bg-transparent">
                    <FileText className="w-4 h-4" />
                    Medical Records
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Vitals & Charts */}
            <div className="lg:col-span-2 space-y-6">
              {/* Vital Signs */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="text-xl font-semibold text-foreground mb-4">Vital Signs</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="neumorphic p-6 bg-card rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Heart className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Heart Rate</p>
                        <p className="text-2xl font-bold text-foreground">{patient.vitals.heartRate} bpm</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="neumorphic p-6 bg-card rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-destructive" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Blood Pressure</p>
                        <p className="text-2xl font-bold text-foreground">{patient.vitals.bloodPressure}</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="neumorphic p-6 bg-card rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Droplets className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Oxygen Level</p>
                        <p className="text-2xl font-bold text-foreground">{patient.vitals.oxygenLevel}%</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="neumorphic p-6 bg-card rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="text-2xl font-bold text-foreground">{patient.vitals.temperature}°F</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>

              {/* Heart Rate Chart */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl">
                  <h3 className="font-semibold text-foreground mb-4">Heart Rate (24h)</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={patient.heartRateData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="time" stroke="#6F6F6F" />
                      <YAxis stroke="#6F6F6F" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #E5E7EB",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#7B68EE"
                        strokeWidth={3}
                        dot={{ fill: "#7B68EE" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </motion.div>

              {/* Blood Cell Count Chart */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl">
                  <h3 className="font-semibold text-foreground mb-4">Blood Cell Count</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={patient.bloodCellData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="type" stroke="#6F6F6F" />
                      <YAxis stroke="#6F6F6F" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #E5E7EB",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="count" fill="#5D9CEC" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </motion.div>
            </div>

            {/* Right Column - Medical History & Prescriptions */}
            <div className="space-y-6">
              {/* Active Prescriptions */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Active Prescriptions</h3>
                    <Pill className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-3">
                    {patient.prescriptions
                      .filter((p) => p.status === "active")
                      .map((prescription) => (
                        <div key={prescription.id} className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                          <p className="font-semibold text-foreground">{prescription.medication}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {prescription.dosage} • {prescription.frequency}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">Until {prescription.endDate}</p>
                        </div>
                      ))}
                  </div>
                </Card>
              </motion.div>

              {/* Medical History */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Medical History</h3>
                    <FileText className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="space-y-4">
                    {patient.medicalHistory.map((record, index) => (
                      <div key={index} className="pb-4 border-b border-border last:border-0 last:pb-0">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-foreground">{record.condition}</p>
                          <span className="text-xs text-muted-foreground">{record.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{record.notes}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Test Results */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Recent Tests</h3>
                    <Activity className="w-5 h-5 text-accent" />
                  </div>
                  <div className="space-y-3">
                    {patient.testResults.map((test, index) => (
                      <div key={index} className="p-4 rounded-xl bg-accent/5 border border-accent/10">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-foreground text-sm">{test.test}</p>
                          <Badge
                            variant={test.status === "normal" ? "secondary" : "destructive"}
                            className={test.status === "normal" ? "bg-accent/10 text-accent" : ""}
                          >
                            {test.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{test.result}</p>
                        <p className="text-xs text-muted-foreground mt-2">{test.date}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
