"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"
import { PatientNavbar } from "@/components/patient/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { Lock, QrCodeIcon, Shield, Download, Share2, X, Clock } from "lucide-react"
import QRCode from "qrcode"

export default function PatientQRPage() {
  const { user } = useAuth()
  const [pin, setPin] = useState(["", "", "", ""])
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [error, setError] = useState("")
  const [qrDataUrl, setQrDataUrl] = useState("")
  const [timeRemaining, setTimeRemaining] = useState(10)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const correctPin = "1234"

  useEffect(() => {
    if (isUnlocked) {
      setTimeRemaining(10)

      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleReset()
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current)
        }
      }
    }
  }, [isUnlocked])

  useEffect(() => {
    if (isUnlocked && user) {
      const patientData = {
        id: user.id,
        name: user.name,
        email: user.email,
      }
      QRCode.toDataURL(JSON.stringify(patientData), {
        width: 300,
        margin: 2,
        color: {
          dark: "#7B68EE",
          light: "#FFFFFF",
        },
      }).then(setQrDataUrl)
    }
  }, [isUnlocked, user])

  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newPin = [...pin]
    newPin[index] = value
    setPin(newPin)
    setError("")

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }

    if (index === 3 && value) {
      const enteredPin = newPin.join("")
      if (enteredPin === correctPin) {
        setIsUnlocked(true)
      } else {
        setError("Incorrect PIN. Try again.")
        setTimeout(() => {
          setPin(["", "", "", ""])
          inputRefs.current[0]?.focus()
        }, 1000)
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleDownload = () => {
    if (qrDataUrl) {
      const link = document.createElement("a")
      link.href = qrDataUrl
      link.download = "swasth-id-qr.png"
      link.click()
    }
  }

  const handleReset = () => {
    setIsUnlocked(false)
    setPin(["", "", "", ""])
    setError("")
    setTimeRemaining(10)
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }

  return (
    <ProtectedRoute allowedRole="patient">
      <div className="min-h-screen bg-background">
        <PatientNavbar />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">My Swasth QR</h1>
            <p className="text-muted-foreground">Your secure medical identification code</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <Card className="neumorphic p-8 bg-card rounded-2xl">
                <AnimatePresence mode="wait">
                  {!isUnlocked ? (
                    <motion.div
                      key="locked"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center"
                    >
                      <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-primary/10 flex items-center justify-center">
                        <Lock className="w-16 h-16 text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold text-foreground mb-2">QR Code Locked</h2>
                      <p className="text-muted-foreground mb-8">Enter your 4-digit PIN to view your QR code</p>

                      <div className="flex justify-center gap-4 mb-6">
                        {pin.map((digit, index) => (
                          <Input
                            key={index}
                            ref={(el) => {
                              inputRefs.current[index] = el
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handlePinChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className="w-16 h-16 text-center text-2xl font-bold neumorphic-inset"
                            autoFocus={index === 0}
                          />
                        ))}
                      </div>

                      {error && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-destructive text-sm mb-4"
                        >
                          {error}
                        </motion.p>
                      )}

                      <p className="text-xs text-muted-foreground">Demo PIN: 1234</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="unlocked"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-foreground">Your QR Code</h2>
                        <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="mb-4 flex items-center justify-center gap-2 text-lg font-semibold"
                      >
                        <Clock className="w-5 h-5 text-primary" />
                        <span className={timeRemaining <= 3 ? "text-destructive" : "text-primary"}>
                          {timeRemaining}s remaining
                        </span>
                      </motion.div>

                      {qrDataUrl && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                          className="mb-6"
                        >
                          <div className="inline-block p-6 rounded-2xl bg-white neumorphic">
                            <img src={qrDataUrl || "/placeholder.svg"} alt="Patient QR Code" className="w-64 h-64" />
                          </div>
                        </motion.div>
                      )}

                      <div className="flex gap-3 justify-center">
                        <Button
                          onClick={handleDownload}
                          className="bg-primary hover:bg-primary/90 neumorphic-hover gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                        <Button variant="outline" className="neumorphic-hover gap-2 bg-transparent">
                          <Share2 className="w-4 h-4" />
                          Share
                        </Button>
                      </div>

                      <p className="text-xs text-muted-foreground mt-4">
                        QR code will lock automatically after timer expires
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>

            {/* Right Column - Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Security & Privacy</h3>
                </div>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>Your QR code is protected with a 4-digit PIN for your security.</p>
                  <p>QR code is visible for only 10 seconds after unlocking.</p>
                  <p>Only authorized healthcare providers can access your medical information.</p>
                  <p>All data is encrypted and complies with healthcare privacy regulations.</p>
                </div>
              </Card>

              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <QrCodeIcon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground">How to Use</h3>
                </div>
                <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
                  <li>Enter your 4-digit PIN to unlock your QR code</li>
                  <li>QR code will be visible for 10 seconds</li>
                  <li>Show the QR code to your healthcare provider</li>
                  <li>They will scan it to access your medical information</li>
                  <li>QR code automatically locks after 10 seconds</li>
                </ol>
              </Card>

              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <h3 className="font-semibold text-foreground mb-4">QR Code Contains</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Patient ID</span>
                    <span className="text-sm font-semibold text-foreground">{user?.id}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Full Name</span>
                    <span className="text-sm font-semibold text-foreground">{user?.name}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Email</span>
                    <span className="text-sm font-semibold text-foreground">{user?.email}</span>
                  </div>
                </div>
              </Card>

              <Card className="neumorphic p-6 bg-card rounded-2xl">
                <h3 className="font-semibold text-foreground mb-4">PIN Management</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Keep your PIN secure and change it regularly for better security.
                </p>
                <Button variant="outline" className="w-full neumorphic-hover bg-transparent">
                  Change PIN
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
