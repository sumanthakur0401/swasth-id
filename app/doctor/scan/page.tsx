"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"
import { DoctorNavbar } from "@/components/doctor/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { QRScanner } from "@/components/doctor/qr-scanner"
import { PatientDetailsModal } from "@/components/doctor/patient-details-modal"
import { mockPatients, type Patient } from "@/lib/mock-data"
import { QrCode, Scan, AlertCircle } from "lucide-react"

export default function DoctorScanPage() {
  const [showScanner, setShowScanner] = useState(false)
  const [scannedPatient, setScannedPatient] = useState<Patient | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleScanSuccess = (decodedText: string) => {
    console.log("[v0] Decoded QR data:", decodedText)

    try {
      const patientData = JSON.parse(decodedText)
      console.log("[v0] Parsed patient data:", patientData)

      // Find patient in mock data by ID
      const patient = mockPatients.find((p) => p.id === patientData.id)

      if (patient) {
        setScannedPatient(patient)
        setError(null)
      } else {
        setError("Patient not found in database")
      }
    } catch (err) {
      console.error("[v0] Error parsing QR data:", err)
      setError("Invalid QR code format")
    }

    setShowScanner(false)
  }

  return (
    <ProtectedRoute allowedRole="doctor">
      <div className="min-h-screen bg-background">
        <DoctorNavbar />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Scan Patient QR</h1>
            <p className="text-muted-foreground">Quickly access patient information by scanning their Swasth QR code</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="neumorphic p-8 bg-card rounded-2xl text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-primary/10 flex items-center justify-center">
                <QrCode className="w-16 h-16 text-primary" />
              </div>

              <h2 className="text-2xl font-bold text-foreground mb-2">Ready to Scan</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Click the button below to activate your camera and scan a patient's QR code. Make sure the patient has
                unlocked their QR code before scanning.
              </p>

              <Button
                onClick={() => setShowScanner(true)}
                className="bg-primary hover:bg-primary/90 neumorphic-hover gap-2 text-lg px-8 py-6"
              >
                <Scan className="w-6 h-6" />
                Start Scanning
              </Button>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 rounded-xl bg-destructive/10 flex items-center gap-3 justify-center"
                >
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  <p className="text-destructive font-medium">{error}</p>
                </motion.div>
              )}
            </Card>
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Card className="neumorphic p-6 bg-card rounded-2xl">
              <h3 className="font-semibold text-foreground mb-4">How to Scan</h3>
              <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
                <li>Ask the patient to unlock their QR code using their PIN</li>
                <li>Click "Start Scanning" to activate your device camera</li>
                <li>Position the patient's QR code within the camera frame</li>
                <li>The system will automatically scan and display patient information</li>
                <li>Review patient details including vitals, medications, and medical history</li>
              </ol>
            </Card>
          </motion.div>

          {/* Security Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            <Card className="neumorphic p-6 bg-card rounded-2xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Privacy & Security</h3>
                  <p className="text-sm text-muted-foreground">
                    All patient data is encrypted and protected. Only authorized healthcare providers can access patient
                    information through QR scanning. Patient QR codes are time-limited and automatically lock after 10
                    seconds for security.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* QR Scanner Modal */}
      <AnimatePresence>
        {showScanner && <QRScanner onScanSuccess={handleScanSuccess} onClose={() => setShowScanner(false)} />}
      </AnimatePresence>

      {/* Patient Details Modal */}
      <AnimatePresence>
        {scannedPatient && <PatientDetailsModal patient={scannedPatient} onClose={() => setScannedPatient(null)} />}
      </AnimatePresence>
    </ProtectedRoute>
  )
}
