"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Camera, AlertCircle, CheckCircle2 } from "lucide-react"
import { Html5Qrcode } from "html5-qrcode"

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void
  onClose: () => void
}

export function QRScanner({ onScanSuccess, onClose }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [scanSuccess, setScanSuccess] = useState(false)
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const hasScannedRef = useRef(false)

  useEffect(() => {
    startScanner()

    return () => {
      stopScanner()
    }
  }, [])

  const startScanner = async () => {
    try {
      setError(null)
      const html5QrCode = new Html5Qrcode("qr-reader")
      scannerRef.current = html5QrCode

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          if (!hasScannedRef.current) {
            hasScannedRef.current = true
            setScanSuccess(true)
            console.log("[v0] QR Code scanned:", decodedText)

            // Stop scanner and call success callback after animation
            setTimeout(() => {
              stopScanner()
              onScanSuccess(decodedText)
            }, 1000)
          }
        },
        (errorMessage) => {
          // Ignore scan errors (they happen continuously while scanning)
        },
      )

      setIsScanning(true)
    } catch (err) {
      console.error("[v0] Error starting scanner:", err)
      setError("Unable to access camera. Please check permissions.")
      setIsScanning(false)
    }
  }

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop()
        scannerRef.current.clear()
      } catch (err) {
        console.error("[v0] Error stopping scanner:", err)
      }
    }
  }

  const handleClose = () => {
    stopScanner()
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md"
      >
        <Card className="neumorphic p-6 bg-card rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Scan Patient QR Code</h2>
            <Button variant="ghost" size="sm" onClick={handleClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="relative">
            <div id="qr-reader" className="rounded-xl overflow-hidden" style={{ width: "100%", border: "none" }} />

            <AnimatePresence>
              {scanSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-primary/90 rounded-xl flex items-center justify-center"
                >
                  <div className="text-center text-white">
                    <CheckCircle2 className="w-16 h-16 mx-auto mb-2" />
                    <p className="text-lg font-semibold">Scan Successful!</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!isScanning && !error && (
              <div className="absolute inset-0 bg-muted/50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-12 h-12 mx-auto mb-2 text-muted-foreground animate-pulse" />
                  <p className="text-sm text-muted-foreground">Initializing camera...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="absolute inset-0 bg-destructive/10 rounded-xl flex items-center justify-center p-4">
                <div className="text-center">
                  <AlertCircle className="w-12 h-12 mx-auto mb-2 text-destructive" />
                  <p className="text-sm text-destructive">{error}</p>
                  <Button onClick={startScanner} className="mt-4" size="sm">
                    Retry
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Camera className="w-4 h-4" />
              <span>Position the QR code within the frame</span>
            </div>
            <p className="text-xs text-muted-foreground">
              The camera will automatically scan when a QR code is detected
            </p>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
