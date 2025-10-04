"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { PatientNavbar } from "@/components/patient/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  mockPatients,
  availableWidgets,
  supplementDetails,
  doctorAppointmentDetails,
  type WidgetDefinition,
  type SupplementDetail,
  type DoctorAppointmentDetail,
} from "@/lib/mock-data"
import {
  Activity,
  Droplets,
  Calendar,
  Clock,
  Plus,
  Heart,
  Search,
  Filter,
  ArrowUpRight,
  MessageCircle,
  ChevronDown,
  Thermometer,
  Wind,
  Gauge,
  Edit3,
  X,
  GripVertical,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Moon,
  Footprints,
  MapPin,
  Phone,
  Mail,
  FileText,
  QrCode,
  Lock,
} from "lucide-react"
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import Image from "next/image"
import { useRouter } from "next/navigation" // Added useRouter import

export default function PatientDashboard() {
  const patient = mockPatients[0]
  const router = useRouter() // Added router instance
  const [searchQuery, setSearchQuery] = useState("")
  const [isEditMode, setIsEditMode] = useState(false)
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false)
  const [selectedWidget, setSelectedWidget] = useState<WidgetDefinition | null>(null)
  const [selectedSupplement, setSelectedSupplement] = useState<SupplementDetail | null>(null)
  const [selectedDoctorAppointment, setSelectedDoctorAppointment] = useState<DoctorAppointmentDetail | null>(null)
  const [showAppointmentDetail, setShowAppointmentDetail] = useState(false)
  const [activeWidgets, setActiveWidgets] = useState<string[]>([
    "heart-rate",
    "blood-cell",
    "water",
    "blood-pressure",
    "temperature",
    "oxygen-level",
    "qr-code", // Added QR code widget to activeWidgets
  ])

  const filteredWidgets = activeWidgets.filter((widgetId) => {
    const widget = availableWidgets.find((w) => w.id === widgetId)
    return widget?.name.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const latestAppointments = [
    {
      id: 1,
      name: "Dr. Asmira Amri",
      specialty: "Cardiologist",
      date: "15 Nov 2024",
      avatar: "/doctor-avatar.png",
    },
    {
      id: 2,
      name: "Dr. Casandra",
      specialty: "Pediatrician",
      date: "2 Nov 2024",
      avatar: "/doctor-avatar.png",
    },
    {
      id: 3,
      name: "Dr. Imannuel John",
      specialty: "GP",
      date: "13 Oct 2024",
      avatar: "/doctor-avatar.png",
    },
    {
      id: 4,
      name: "Dr. Hugo Olafson",
      specialty: "Neurologist",
      date: "11 Aug 2024",
      avatar: "/doctor-avatar.png",
    },
  ]

  const supplements = [
    { id: "01", name: "Fish Oil", image: "/fish-oil-supplement.jpg" },
    { id: "02", name: "Vitamin B", image: "/vitamin-b-supplement.jpg" },
    { id: "03", name: "Stamina Booster", image: "/stamina-supplement.jpg" },
    { id: "04", name: "Blood Booster", image: "/blood-supplement.jpg" },
    { id: "05", name: "Skin Medication", image: "/skin-medication.jpg" },
    { id: "06", name: "Bone Medication", image: "/bone-supplement.jpg" },
  ]

  const filteredAppointments = latestAppointments.filter(
    (apt) =>
      apt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.specialty.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const upcomingAppointment = patient.appointments[0]

  const handleAddWidget = (widgetId: string) => {
    if (!activeWidgets.includes(widgetId)) {
      setActiveWidgets([...activeWidgets, widgetId])
    }
    setShowAddWidgetModal(false)
  }

  const handleRemoveWidget = (widgetId: string) => {
    setActiveWidgets(activeWidgets.filter((id) => id !== widgetId))
  }

  const renderWidget = (widgetId: string, index: number) => {
    const widgetDef = availableWidgets.find((w) => w.id === widgetId)
    if (!widgetDef) return null

    let content = null
    let value = ""
    let unit = ""

    switch (widgetId) {
      case "heart-rate":
        value = patient.heartRate.toString()
        unit = "BPM"
        content = (
          <ResponsiveContainer width="100%" height={50}>
            <LineChart data={patient.heartRateData}>
              <Line type="monotone" dataKey="rate" stroke="#7B68EE" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )
        break
      case "blood-cell":
        value = "9800"
        unit = "uL"
        content = (
          <ResponsiveContainer width="100%" height={50}>
            <BarChart data={patient.bloodCellData}>
              <Bar dataKey="count" fill="#FF6B81" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )
        break
      case "water":
        value = "89%"
        unit = "1.78/2L"
        content = (
          <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "89%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-[#00C4CC] to-[#00E5E5] rounded-full"
            />
          </div>
        )
        break
      case "blood-pressure":
        value = patient.vitals.bloodPressure
        unit = "mmHg"
        content = (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[75%] bg-[#5D9CEC] rounded-full" />
            </div>
            <span className="text-xs font-medium text-[#5D9CEC]">Normal</span>
          </div>
        )
        break
      case "temperature":
        value = patient.vitals.temperature.toString()
        unit = "°F"
        content = (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[98%] bg-orange-500 rounded-full" />
            </div>
            <span className="text-xs font-medium text-orange-500">Normal</span>
          </div>
        )
        break
      case "oxygen-level":
        value = patient.vitals.oxygenLevel.toString()
        unit = "%"
        content = (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[98%] bg-emerald-500 rounded-full" />
            </div>
            <span className="text-xs font-medium text-emerald-500">Excellent</span>
          </div>
        )
        break
      case "sleep":
        value = patient.sleepHours.toString()
        unit = "hours"
        content = (
          <ResponsiveContainer width="100%" height={50}>
            <BarChart data={patient.sleepData}>
              <Bar dataKey="hours" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )
        break
      case "steps":
        value = patient.dailySteps.toLocaleString()
        unit = "steps"
        content = (
          <ResponsiveContainer width="100%" height={50}>
            <LineChart data={patient.stepsData}>
              <Line type="monotone" dataKey="steps" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )
        break
      case "qr-code":
        value = "Secure"
        unit = "ID"
        content = (
          <div className="flex items-center justify-center h-[50px]">
            <div className="relative w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
              <QrCode className="w-8 h-8 text-primary" />
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                <Lock className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
        )
        break
    }

    const iconMap: Record<string, any> = {
      Heart,
      Activity,
      Droplets,
      Gauge,
      Thermometer,
      Wind,
      Moon,
      Footprints,
      QrCode, // Added QrCode to icon map
    }

    const IconComponent = iconMap[widgetDef.icon] || Activity

    const colorMap: Record<string, string> = {
      "heart-rate": "#7B68EE",
      "blood-cell": "#FF6B81",
      water: "#00C4CC",
      "blood-pressure": "#5D9CEC",
      temperature: "#f97316",
      "oxygen-level": "#10b981",
      sleep: "#8B5CF6",
      steps: "#10b981",
      "qr-code": "#7B68EE", // Added QR code color
    }

    const handleWidgetClick = () => {
      if (isEditMode) return
      if (widgetId === "qr-code") {
        router.push("/patient/qr")
      } else {
        setSelectedWidget(widgetDef)
      }
    }

    return (
      <motion.div
        key={widgetId}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ delay: index * 0.05 }}
        className="relative group"
      >
        <Card
          className="neumorphic p-4 bg-card rounded-2xl border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow h-[180px] flex flex-col"
          onClick={handleWidgetClick} // Use new click handler
        >
          {isEditMode && (
            <>
              <div className="absolute -top-2 -right-2 z-10">
                <Button
                  size="icon"
                  variant="destructive"
                  className="w-6 h-6 rounded-full shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemoveWidget(widgetId)
                  }}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
              <div className="absolute top-2 left-2 cursor-grab active:cursor-grabbing">
                <GripVertical className="w-4 h-4 text-muted-foreground" />
              </div>
            </>
          )}
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-muted-foreground">{widgetDef.name}</p>
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${colorMap[widgetId]}20` }}
            >
              <IconComponent className="w-3.5 h-3.5" style={{ color: colorMap[widgetId] }} />
            </div>
          </div>
          <p className="text-2xl font-bold text-foreground mb-0.5">
            {value} <span className="text-sm font-normal text-muted-foreground">{unit}</span>
          </p>
          <div className="mt-auto">{content}</div>
        </Card>
      </motion.div>
    )
  }

  return (
    <ProtectedRoute allowedRole="patient">
      <div className="min-h-screen bg-background">
        <PatientNavbar />

        <div className="flex flex-col lg:flex-row">
          {/* Left Content Area */}
          <div className="flex-1 px-4 md:px-8 py-6 lg:pr-0">
            {/* Welcome Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Hello, {patient.name.split(" ")[0]}
              </h1>
              <p className="text-base text-muted-foreground">
                You have <span className="font-semibold text-foreground">1 appointment</span> today
              </p>
            </motion.div>

            {/* Search Bar and Edit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6"
            >
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search widgets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-11 bg-card border-0 rounded-xl h-11 shadow-sm"
                />
              </div>
              <Button variant="outline" className="bg-card border-0 rounded-xl h-11 shadow-sm hover:bg-muted/50">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" className="bg-card border-0 rounded-xl h-11 shadow-sm hover:bg-muted/50">
                Sort By
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant={isEditMode ? "default" : "outline"}
                className={`rounded-xl h-11 shadow-sm ${isEditMode ? "bg-primary text-white" : "bg-card border-0 hover:bg-muted/50"}`}
                onClick={() => setIsEditMode(!isEditMode)}
              >
                <Edit3 className="w-4 h-4 mr-2" />
                {isEditMode ? "Done" : "Edit"}
              </Button>
            </motion.div>

            {/* Widgets Grid */}
            <AnimatePresence mode="popLayout">
              {filteredWidgets.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {filteredWidgets.map((widgetId, index) => renderWidget(widgetId, index))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 mb-6"
                >
                  <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-semibold text-foreground mb-2">No widgets found</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your search query</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Add Widget Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center mb-6"
            >
              <button
                onClick={() => setShowAddWidgetModal(true)}
                className="group w-20 h-20 rounded-full border-2 border-dashed border-muted-foreground/30 flex flex-col items-center justify-center hover:border-primary hover:bg-primary/5 transition-all"
              >
                <Plus className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-xs text-muted-foreground group-hover:text-primary mt-1 transition-colors">
                  Add Widget
                </span>
              </button>
            </motion.div>

            {/* Latest Appointments and Vitamin Supplements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
              {/* Latest Appointments */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg h-full flex flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-foreground mb-1">Latest Appointments</h2>
                      <p className="text-sm text-muted-foreground">Stay updated on your last healthcare visit.</p>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground transition-colors">
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-2 flex-1">
                    {filteredAppointments.map((appointment, index) => (
                      <motion.div
                        key={appointment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        onClick={() => setSelectedDoctorAppointment(doctorAppointmentDetails[index])}
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/30 transition-colors cursor-pointer group"
                      >
                        <Avatar className="w-12 h-12 border-2 border-secondary/50">
                          <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.name} />
                          <AvatarFallback className="bg-secondary text-secondary-foreground">
                            {appointment.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground text-sm mb-0.5">{appointment.name}</h3>
                          <p className="text-xs text-muted-foreground">
                            {appointment.specialty} • {appointment.date}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Your Vitamin Supplements */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg h-full flex flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-foreground mb-1">Your Vitamin Supplements</h2>
                      <p className="text-sm text-muted-foreground">
                        Don't forget to take your daily vitamin supplements today!
                      </p>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground transition-colors">
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-3 flex-1">
                    {supplements.map((supplement, index) => {
                      const supplementDetail = supplementDetails.find((s) => s.id === supplement.id)
                      return (
                        <motion.div
                          key={supplement.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.05 }}
                          onClick={() => supplementDetail && setSelectedSupplement(supplementDetail)}
                          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-all cursor-pointer group"
                        >
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                            <Image
                              src={supplement.image || "/placeholder.svg"}
                              alt={supplement.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform"
                            />
                          </div>
                          <div className="text-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-0.5">{supplement.id}</p>
                            <p className="text-xs font-bold text-foreground">{supplement.name}</p>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Right Sidebar - Upcoming Appointment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full lg:w-[420px] lg:min-h-screen border-t lg:border-t-0 lg:border-l border-border/50 bg-card/30 p-6 lg:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Upcoming Appointment</h2>
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>

            <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg">
              {/* Doctor Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Dr. Sasmita RA</h3>
                  <Badge className="bg-primary text-white hover:bg-primary/90 border-0 rounded-full px-4 py-1.5">
                    Dentist
                  </Badge>
                </div>
                <button className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-foreground/90 transition-colors shadow-lg">
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>

              {/* Doctor Image */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5">
                <Image
                  src="/professional-female-dentist.png"
                  alt="Dr. Sasmita RA"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* About Doctor */}
              <div className="mb-6">
                <h4 className="font-bold text-foreground mb-3">About Doctor Sasmita</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dr. Sasmita is a skilled dentist dedicated to providing top-quality dental care with a focus on
                  patient comfort and satisfaction.{" "}
                  <button className="text-primary hover:underline font-medium">See more</button>
                </p>
              </div>

              {/* Appointment Details */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Date & Time</p>
                    <p className="font-bold text-foreground text-sm">23 Nov, 12:30 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Duration</p>
                    <p className="font-bold text-foreground text-sm">30 Minutes</p>
                  </div>
                </div>
              </div>

              {/* Check Appointments Button */}
              <Button
                onClick={() => setShowAppointmentDetail(true)}
                className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-xl h-12 text-base font-bold shadow-lg"
              >
                Check Appointments
              </Button>
            </Card>
          </motion.div>
        </div>

        {/* Add Widget Modal */}
        <Dialog open={showAddWidgetModal} onOpenChange={setShowAddWidgetModal}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Add Widget</DialogTitle>
              <DialogDescription>Choose a widget to add to your dashboard</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {availableWidgets.map((widget) => {
                const isActive = activeWidgets.includes(widget.id)
                const IconComponent =
                  {
                    Heart,
                    Activity,
                    Droplets,
                    Gauge,
                    Thermometer,
                    Wind,
                    QrCode, // Added QrCode to available widgets
                  }[widget.icon] || Activity

                return (
                  <Card
                    key={widget.id}
                    className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                      isActive ? "border-primary bg-primary/5" : "border-border"
                    }`}
                    onClick={() => handleAddWidget(widget.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                          {widget.name}
                          {isActive && <CheckCircle className="w-4 h-4 text-primary" />}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-2">{widget.category}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">{widget.description}</p>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </DialogContent>
        </Dialog>

        {/* Widget Detail Modal */}
        <Dialog open={!!selectedWidget} onOpenChange={() => setSelectedWidget(null)}>
          <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
            {selectedWidget && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      {(() => {
                        const IconComponent =
                          {
                            Heart,
                            Activity,
                            Droplets,
                            Gauge,
                            Thermometer,
                            Wind,
                            QrCode, // Added QrCode to icon map
                          }[selectedWidget.icon] || Activity
                        return <IconComponent className="w-6 h-6 text-primary" />
                      })()}
                    </div>
                    <div>
                      <DialogTitle className="text-2xl font-bold">{selectedWidget.name}</DialogTitle>
                      <Badge variant="secondary" className="mt-1">
                        {selectedWidget.category}
                      </Badge>
                    </div>
                  </div>
                  <DialogDescription className="text-base leading-relaxed mt-4">
                    {selectedWidget.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-6">
                  {/* Normal Range */}
                  <div className="p-4 rounded-xl bg-muted/30">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h3 className="font-bold text-foreground">Normal Range</h3>
                    </div>
                    <p className="text-lg font-semibold text-primary">{selectedWidget.normalRange}</p>
                  </div>

                  {/* Historical Data Chart */}
                  {selectedWidget.historicalData && (
                    <div className="p-4 rounded-xl bg-card border">
                      <h3 className="font-bold text-foreground mb-4">7-Day Trend</h3>
                      <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={selectedWidget.historicalData}>
                          <XAxis dataKey="date" stroke="#888" fontSize={12} />
                          <YAxis stroke="#888" fontSize={12} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                            }}
                          />
                          <Line type="monotone" dataKey="value" stroke="#7B68EE" strokeWidth={3} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Health Tips */}
                  <div>
                    <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      Health Tips
                    </h3>
                    <ul className="space-y-2">
                      {selectedWidget.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={showAppointmentDetail} onOpenChange={setShowAppointmentDetail}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Appointment Details</DialogTitle>
              <DialogDescription>Complete information about your upcoming appointment</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 mt-4">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16 border-2 border-primary">
                  <AvatarImage src="/professional-female-dentist.png" alt="Dr. Sasmita RA" />
                  <AvatarFallback>DS</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">Dr. Sasmita RA</h3>
                  <Badge className="bg-primary text-white">Dentist</Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <p className="text-sm font-medium text-muted-foreground">Date & Time</p>
                  </div>
                  <p className="font-bold text-foreground">23 Nov, 2024 at 12:30 PM</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <p className="text-sm font-medium text-muted-foreground">Duration</p>
                  </div>
                  <p className="font-bold text-foreground">30 Minutes</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <p className="text-sm font-medium text-muted-foreground">Location</p>
                </div>
                <p className="font-bold text-foreground">{patient.appointments[0].location}</p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <p className="text-sm font-medium text-muted-foreground">Appointment Type</p>
                </div>
                <p className="font-bold text-foreground">{patient.appointments[0].type}</p>
              </div>

              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  <p className="text-sm font-bold text-foreground">Important Notes</p>
                </div>
                <p className="text-sm text-foreground">{patient.appointments[0].notes}</p>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 bg-primary text-white hover:bg-primary/90">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Doctor
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={!!selectedDoctorAppointment} onOpenChange={() => setSelectedDoctorAppointment(null)}>
          <DialogContent className="max-w-2xl">
            {selectedDoctorAppointment && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">Appointment Details</DialogTitle>
                  <DialogDescription>Information about your past appointment</DialogDescription>
                </DialogHeader>
                <div className="space-y-6 mt-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16 border-2 border-primary">
                      <AvatarImage
                        src={selectedDoctorAppointment.avatar || "/placeholder.svg"}
                        alt={selectedDoctorAppointment.name}
                      />
                      <AvatarFallback>
                        {selectedDoctorAppointment.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1">{selectedDoctorAppointment.name}</h3>
                      <Badge className="bg-primary text-white">{selectedDoctorAppointment.specialty}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-muted/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <p className="text-sm font-medium text-muted-foreground">Date & Time</p>
                      </div>
                      <p className="font-bold text-foreground">
                        {selectedDoctorAppointment.date} at {selectedDoctorAppointment.time}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-primary" />
                        <p className="text-sm font-medium text-muted-foreground">Duration</p>
                      </div>
                      <p className="font-bold text-foreground">{selectedDoctorAppointment.duration}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-muted/30">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      <p className="text-sm font-medium text-muted-foreground">Location</p>
                    </div>
                    <p className="font-bold text-foreground">{selectedDoctorAppointment.location}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-muted/30">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-5 h-5 text-primary" />
                      <p className="text-sm font-medium text-muted-foreground">Appointment Type</p>
                    </div>
                    <p className="font-bold text-foreground">{selectedDoctorAppointment.type}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      <p className="text-sm font-bold text-foreground">Notes</p>
                    </div>
                    <p className="text-sm text-foreground">{selectedDoctorAppointment.notes}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-muted/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <p className="text-xs font-medium text-muted-foreground">Phone</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{selectedDoctorAppointment.phone}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Mail className="w-4 h-4 text-primary" />
                        <p className="text-xs font-medium text-muted-foreground">Email</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{selectedDoctorAppointment.email}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={!!selectedSupplement} onOpenChange={() => setSelectedSupplement(null)}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            {selectedSupplement && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                      <Image
                        src={selectedSupplement.image || "/placeholder.svg"}
                        alt={selectedSupplement.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <DialogTitle className="text-2xl font-bold">{selectedSupplement.name}</DialogTitle>
                      <Badge variant="secondary" className="mt-1">
                        Supplement #{selectedSupplement.id}
                      </Badge>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6 mt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-primary/10">
                      <p className="text-sm text-muted-foreground mb-1">Dosage</p>
                      <p className="text-xl font-bold text-primary">{selectedSupplement.dosage}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/10">
                      <p className="text-sm text-muted-foreground mb-1">Frequency</p>
                      <p className="text-xl font-bold text-secondary">{selectedSupplement.frequency}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-muted/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-primary" />
                      <h3 className="font-bold text-foreground">Best Time to Take</h3>
                    </div>
                    <p className="text-sm text-foreground">{selectedSupplement.bestTime}</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      Health Benefits
                    </h3>
                    <ul className="space-y-2">
                      {selectedSupplement.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-5 h-5 text-orange-500" />
                      <h3 className="font-bold text-foreground">Important Information</h3>
                    </div>
                    <p className="text-sm text-foreground">{selectedSupplement.sideEffects}</p>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
