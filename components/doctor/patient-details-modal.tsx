"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { X, User, Calendar, MapPin, Activity, Pill, FileText, AlertCircle } from "lucide-react"
import type { Patient } from "@/lib/mock-data"

interface PatientDetailsModalProps {
  patient: Patient
  onClose: () => void
}

export function PatientDetailsModal({ patient, onClose }: PatientDetailsModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl my-8"
      >
        <Card className="neumorphic p-6 bg-card rounded-2xl">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 border-4 border-primary">
                <AvatarImage src={patient.avatar || "/placeholder.svg"} alt={patient.name} />
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {patient.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{patient.name}</h2>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {patient.age} years, {patient.gender}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {patient.location}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Patient ID: {patient.id}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Current Vitals */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Current Vitals
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">Heart Rate</p>
                <p className="text-2xl font-bold text-foreground">{patient.vitals.heartRate}</p>
                <p className="text-xs text-muted-foreground">BPM</p>
              </Card>
              <Card className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">Blood Pressure</p>
                <p className="text-2xl font-bold text-foreground">{patient.vitals.bloodPressure}</p>
                <p className="text-xs text-muted-foreground">mmHg</p>
              </Card>
              <Card className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                <p className="text-2xl font-bold text-foreground">{patient.vitals.temperature}</p>
                <p className="text-xs text-muted-foreground">°F</p>
              </Card>
              <Card className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                <p className="text-xs text-muted-foreground mb-1">Oxygen Level</p>
                <p className="text-2xl font-bold text-foreground">{patient.vitals.oxygenLevel}</p>
                <p className="text-xs text-muted-foreground">%</p>
              </Card>
            </div>
          </div>

          {/* Current Diagnosis */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-secondary" />
              Current Diagnosis
            </h3>
            <Card className="neumorphic-inset p-4 bg-card/50 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{patient.condition}</p>
                  <p className="text-sm text-muted-foreground mt-1">Last Visit: {patient.lastVisit}</p>
                </div>
                <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                  Active
                </Badge>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ongoing Medications */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <Pill className="w-5 h-5 text-accent" />
                Ongoing Medications
              </h3>
              <div className="space-y-3">
                {patient.prescriptions
                  .filter((p) => p.status === "active")
                  .map((prescription) => (
                    <Card key={prescription.id} className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground">{prescription.medication}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {prescription.dosage} - {prescription.frequency}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">Started: {prescription.startDate}</p>
                        </div>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          Active
                        </Badge>
                      </div>
                    </Card>
                  ))}
              </div>
            </div>

            {/* Past Treatments */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Past Treatments
              </h3>
              <div className="space-y-3">
                {patient.medicalHistory.map((history, index) => (
                  <Card key={index} className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-foreground">{history.condition}</p>
                      <span className="text-xs text-muted-foreground">{history.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">Dr. {history.doctor}</p>
                    <p className="text-xs text-muted-foreground">{history.notes}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Test Reports */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-secondary" />
              Recent Test Reports
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {patient.testResults.map((test, index) => (
                <Card key={index} className="neumorphic-inset p-4 bg-card/50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{test.test}</p>
                      <p className="text-sm text-muted-foreground mt-1">{test.date}</p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={test.status === "normal" ? "secondary" : "destructive"}
                        className={
                          test.status === "normal" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                        }
                      >
                        {test.result}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <Button className="flex-1 bg-primary hover:bg-primary/90 neumorphic-hover">View Full Medical Record</Button>
            <Button variant="outline" className="flex-1 neumorphic-hover bg-transparent">
              Schedule Appointment
            </Button>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
