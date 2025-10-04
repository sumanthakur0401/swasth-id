"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { PatientNavbar } from "@/components/patient/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { mockDoctors } from "@/lib/mock-data"
import { Search, Filter, Star, Users, Calendar, Video, MessageCircle } from "lucide-react"

export default function PatientDoctors() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("All")

  const specialties = ["All", "Cardiologist", "Dentist", "Pediatrician", "General Practitioner", "Neurologist"]

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = selectedSpecialty === "All" || doctor.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <ProtectedRoute allowedRole="patient">
      <div className="min-h-screen bg-background">
        <PatientNavbar />

        <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Find Doctors</h1>
            <p className="text-base text-muted-foreground">Browse and connect with healthcare professionals</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col md:flex-row items-stretch md:items-center gap-4 mb-8"
          >
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search doctors by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-card border-0 rounded-xl h-12 shadow-sm"
              />
            </div>
            <Button variant="outline" className="bg-card border-0 rounded-xl h-12 shadow-sm hover:bg-muted/50">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {specialties.map((specialty) => (
              <Button
                key={specialty}
                variant={selectedSpecialty === specialty ? "default" : "outline"}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`rounded-xl ${
                  selectedSpecialty === specialty
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "bg-card border-0 shadow-sm hover:bg-muted/50"
                }`}
              >
                {specialty}
              </Button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card className="neumorphic p-6 bg-card rounded-2xl border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-16 h-16 border-2 border-secondary">
                      <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                      <AvatarFallback className="bg-secondary text-secondary-foreground text-lg">
                        {doctor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-1">{doctor.name}</h3>
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 rounded-full">
                        {doctor.specialty}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{doctor.about}</p>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-bold text-foreground">{doctor.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold text-foreground">{doctor.patients}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Patients</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Calendar className="w-4 h-4 text-secondary" />
                        <span className="text-sm font-bold text-foreground">{doctor.experience}y</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Experience</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{doctor.availability}</span>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-foreground text-background hover:bg-foreground/90 rounded-xl">
                      <Video className="w-4 h-4 mr-2" />
                      Book
                    </Button>
                    <Button variant="outline" className="bg-card border-0 rounded-xl shadow-sm hover:bg-muted/50">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <p className="text-muted-foreground text-lg">No doctors found matching your criteria.</p>
            </motion.div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
