"use client"

import { motion } from "framer-motion"
import PatientNavbar from "@/components/patient/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Pill, TestTube, Download, Eye, Calendar, Activity } from "lucide-react"
import { mockPatients } from "@/lib/mock-data"

export default function PatientRecordsPage() {
  const patient = mockPatients[0]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  }

  return (
    <div className="min-h-screen bg-background">
      <PatientNavbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Medical Records</h1>
          <p className="text-muted-foreground">View your complete medical history and documents</p>
        </motion.div>

        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="neumorphic">
            <TabsTrigger value="history" className="gap-2">
              <FileText className="w-4 h-4" />
              Medical History
            </TabsTrigger>
            <TabsTrigger value="prescriptions" className="gap-2">
              <Pill className="w-4 h-4" />
              Prescriptions
            </TabsTrigger>
            <TabsTrigger value="tests" className="gap-2">
              <TestTube className="w-4 h-4" />
              Test Results
            </TabsTrigger>
            <TabsTrigger value="vitals" className="gap-2">
              <Activity className="w-4 h-4" />
              Vitals History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
              {patient.medicalHistory.map((record, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="neumorphic hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{record.condition}</CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(record.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="bg-secondary/20">
                          {record.doctor}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{record.notes}</p>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Eye className="w-4 h-4" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="prescriptions">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
              {patient.prescriptions.map((prescription) => (
                <motion.div key={prescription.id} variants={itemVariants}>
                  <Card className="neumorphic hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{prescription.medication}</CardTitle>
                          <CardDescription>{prescription.dosage}</CardDescription>
                        </div>
                        <Badge
                          variant={prescription.status === "active" ? "default" : "secondary"}
                          className={
                            prescription.status === "active"
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          {prescription.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Frequency</p>
                          <p className="font-medium">{prescription.frequency}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Duration</p>
                          <p className="font-medium">
                            {new Date(prescription.startDate).toLocaleDateString()} -{" "}
                            {new Date(prescription.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Eye className="w-4 h-4" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="tests">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
              {patient.testResults.map((test, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="neumorphic hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{test.test}</CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(test.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </CardDescription>
                        </div>
                        <Badge
                          variant={test.status === "normal" ? "default" : "destructive"}
                          className={
                            test.status === "normal"
                              ? "bg-accent text-accent-foreground"
                              : "bg-alert text-alert-foreground"
                          }
                        >
                          {test.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">Result: {test.result}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Eye className="w-4 h-4" />
                          View Full Report
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Download className="w-4 h-4" />
                          Download PDF
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="vitals">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid gap-4">
              <motion.div variants={itemVariants}>
                <Card className="neumorphic">
                  <CardHeader>
                    <CardTitle>Current Vitals</CardTitle>
                    <CardDescription>Last updated today</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Heart Rate</p>
                        <p className="text-2xl font-bold text-primary">{patient.vitals.heartRate} bpm</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Blood Pressure</p>
                        <p className="text-2xl font-bold text-secondary">{patient.vitals.bloodPressure}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="text-2xl font-bold text-accent">{patient.vitals.temperature}°F</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Oxygen Level</p>
                        <p className="text-2xl font-bold text-accent">{patient.vitals.oxygenLevel}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
