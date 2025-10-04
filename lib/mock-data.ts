export interface Patient {
  id: string
  name: string
  age: number
  gender: string
  avatar: string
  location: string
  nextAppointment: string
  appointmentTime: string
  condition: string
  lastVisit: string
  appointments: {
    id: string
    doctor: string
    specialty: string
    date: string
    time: string
    status: string
    location: string
    type: string
    notes: string
  }[]
  vitals: {
    heartRate: number
    bloodPressure: string
    temperature: number
    oxygenLevel: number
  }
  heartRate: number
  heartRateData: { time: string; rate: number }[]
  bloodCellData: { day: string; count: number }[]
  sleepHours: number
  sleepData: { day: string; hours: number }[]
  dailySteps: number
  stepsData: { day: string; steps: number }[]
  medicalHistory: {
    date: string
    condition: string
    doctor: string
    notes: string
  }[]
  prescriptions: {
    id: string
    medication: string
    dosage: string
    frequency: string
    startDate: string
    endDate: string
    status: "active" | "completed"
  }[]
  testResults: {
    date: string
    test: string
    result: string
    status: "normal" | "abnormal"
  }[]
}

export const mockPatients: Patient[] = [
  {
    id: "P001",
    name: "Manan Tandon",
    age: 34,
    gender: "Male",
    avatar: "/patient-avatar.png",
    location: "New Delhi, India",
    nextAppointment: "Today",
    appointmentTime: "10:30 AM",
    condition: "Routine Checkup",
    lastVisit: "2024-09-15",
    heartRate: 120,
    sleepHours: 7.5,
    sleepData: [
      { day: "Mon", hours: 7 },
      { day: "Tue", hours: 8 },
      { day: "Wed", hours: 7.5 },
      { day: "Thu", hours: 6.5 },
      { day: "Fri", hours: 7.5 },
    ],
    dailySteps: 8500,
    stepsData: [
      { day: "Mon", steps: 8200 },
      { day: "Tue", steps: 9100 },
      { day: "Wed", steps: 8500 },
      { day: "Thu", steps: 7800 },
      { day: "Fri", steps: 8500 },
    ],
    appointments: [
      {
        id: "AP001",
        doctor: "Dr. Suman Thakur",
        specialty: "Cardiologist",
        date: "23 Nov, 2024",
        time: "12:30 PM",
        status: "Upcoming",
        location: "Swasth Heart Center, 2nd Floor, Building A",
        type: "Cardiac Consultation",
        notes: "Please arrive 10 minutes early. Bring your insurance card.",
      },
    ],
    vitals: {
      heartRate: 72,
      bloodPressure: "120/80",
      temperature: 98.6,
      oxygenLevel: 98,
    },
    medicalHistory: [
      {
        date: "2024-09-15",
        condition: "Annual Physical",
        doctor: "Dr. Suman Thakur",
        notes: "All vitals normal. Continue current medication.",
      },
      {
        date: "2024-06-20",
        condition: "Flu",
        doctor: "Dr. Suman Thakur",
        notes: "Prescribed antibiotics. Rest recommended.",
      },
    ],
    prescriptions: [
      {
        id: "RX001",
        medication: "Vitamin D3",
        dosage: "1000 IU",
        frequency: "Once daily",
        startDate: "2024-09-15",
        endDate: "2025-03-15",
        status: "active",
      },
      {
        id: "RX002",
        medication: "Omega-3",
        dosage: "1000 mg",
        frequency: "Once daily",
        startDate: "2024-09-15",
        endDate: "2025-03-15",
        status: "active",
      },
    ],
    testResults: [
      {
        date: "2024-09-15",
        test: "Complete Blood Count",
        result: "Normal",
        status: "normal",
      },
      {
        date: "2024-09-15",
        test: "Lipid Panel",
        result: "Normal",
        status: "normal",
      },
    ],
    heartRateData: [
      { time: "Mon", rate: 115 },
      { time: "Tue", rate: 125 },
      { time: "Wed", rate: 118 },
      { time: "Thu", rate: 122 },
      { time: "Fri", rate: 120 },
      { time: "Sat", rate: 117 },
      { time: "Sun", rate: 119 },
    ],
    bloodCellData: [
      { day: "Mon", count: 9200 },
      { day: "Tue", count: 9800 },
      { day: "Wed", count: 9500 },
      { day: "Thu", count: 9700 },
      { day: "Fri", count: 9800 },
    ],
  },
  {
    id: "P002",
    name: "Ankit Adhana",
    age: 28,
    gender: "Male",
    avatar: "/patient-avatar.png",
    location: "Mumbai, India",
    nextAppointment: "Tomorrow",
    appointmentTime: "2:00 PM",
    condition: "Follow-up",
    lastVisit: "2024-09-20",
    heartRate: 118,
    sleepHours: 7,
    sleepData: [
      { day: "Mon", hours: 7 },
      { day: "Tue", hours: 8 },
      { day: "Wed", hours: 7.5 },
      { day: "Thu", hours: 6.5 },
      { day: "Fri", hours: 7.5 },
    ],
    dailySteps: 8000,
    stepsData: [
      { day: "Mon", steps: 8200 },
      { day: "Tue", steps: 9100 },
      { day: "Wed", steps: 8500 },
      { day: "Thu", steps: 7800 },
      { day: "Fri", steps: 8500 },
    ],
    appointments: [],
    vitals: {
      heartRate: 68,
      bloodPressure: "118/76",
      temperature: 98.4,
      oxygenLevel: 99,
    },
    medicalHistory: [
      {
        date: "2024-09-20",
        condition: "Migraine",
        doctor: "Dr. Tapan Yadav",
        notes: "Prescribed pain management medication.",
      },
    ],
    prescriptions: [
      {
        id: "RX003",
        medication: "Sumatriptan",
        dosage: "50 mg",
        frequency: "As needed",
        startDate: "2024-09-20",
        endDate: "2025-09-20",
        status: "active",
      },
    ],
    testResults: [
      {
        date: "2024-09-20",
        test: "MRI Scan",
        result: "Normal",
        status: "normal",
      },
    ],
    heartRateData: [
      { time: "Mon", rate: 115 },
      { time: "Tue", rate: 125 },
      { time: "Wed", rate: 118 },
      { time: "Thu", rate: 122 },
      { time: "Fri", rate: 120 },
      { time: "Sat", rate: 117 },
      { time: "Sun", rate: 119 },
    ],
    bloodCellData: [
      { day: "Mon", count: 9200 },
      { day: "Tue", count: 9800 },
      { day: "Wed", count: 9500 },
      { day: "Thu", count: 9700 },
      { day: "Fri", count: 9800 },
    ],
  },
  {
    id: "P003",
    name: "Deepanshu Single",
    age: 45,
    gender: "Male",
    avatar: "/patient-avatar.png",
    location: "Bangalore, India",
    nextAppointment: "Oct 12",
    appointmentTime: "11:00 AM",
    condition: "Diabetes Management",
    lastVisit: "2024-08-30",
    heartRate: 122,
    sleepHours: 7,
    sleepData: [
      { day: "Mon", hours: 7 },
      { day: "Tue", hours: 8 },
      { day: "Wed", hours: 7.5 },
      { day: "Thu", hours: 6.5 },
      { day: "Fri", hours: 7.5 },
    ],
    dailySteps: 9000,
    stepsData: [
      { day: "Mon", steps: 8200 },
      { day: "Tue", steps: 9100 },
      { day: "Wed", steps: 8500 },
      { day: "Thu", steps: 7800 },
      { day: "Fri", steps: 8500 },
    ],
    appointments: [],
    vitals: {
      heartRate: 76,
      bloodPressure: "130/85",
      temperature: 98.7,
      oxygenLevel: 97,
    },
    medicalHistory: [
      {
        date: "2024-08-30",
        condition: "Type 2 Diabetes",
        doctor: "Dr. Mehak Kapoor",
        notes: "Blood sugar levels improving. Continue medication.",
      },
    ],
    prescriptions: [
      {
        id: "RX004",
        medication: "Metformin",
        dosage: "500 mg",
        frequency: "Twice daily",
        startDate: "2024-01-15",
        endDate: "2025-01-15",
        status: "active",
      },
    ],
    testResults: [
      {
        date: "2024-08-30",
        test: "HbA1c",
        result: "6.8%",
        status: "normal",
      },
      {
        date: "2024-08-30",
        test: "Fasting Glucose",
        result: "110 mg/dL",
        status: "normal",
      },
    ],
    heartRateData: [
      { time: "Mon", rate: 115 },
      { time: "Tue", rate: 125 },
      { time: "Wed", rate: 118 },
      { time: "Thu", rate: 122 },
      { time: "Fri", rate: 120 },
      { time: "Sat", rate: 117 },
      { time: "Sun", rate: 119 },
    ],
    bloodCellData: [
      { day: "Mon", count: 9200 },
      { day: "Tue", count: 9800 },
      { day: "Wed", count: 9500 },
      { day: "Thu", count: 9700 },
      { day: "Fri", count: 9800 },
    ],
  },
]

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  type: string
  status: "scheduled" | "completed" | "cancelled"
}

export const mockAppointments: Appointment[] = [
  {
    id: "A001",
    patientId: "P001",
    patientName: "Manan Tandon",
    date: "2024-10-04",
    time: "10:30 AM",
    type: "Routine Checkup",
    status: "scheduled",
  },
  {
    id: "A002",
    patientId: "P002",
    patientName: "Ankit Adhana",
    date: "2024-10-05",
    time: "2:00 PM",
    type: "Follow-up",
    status: "scheduled",
  },
  {
    id: "A003",
    patientId: "P003",
    patientName: "Deepanshu Single",
    date: "2024-10-12",
    time: "11:00 AM",
    type: "Diabetes Management",
    status: "scheduled",
  },
]

export interface Doctor {
  id: string
  name: string
  specialty: string
  experience: number
  rating: number
  patients: number
  avatar: string
  availability: string
  about: string
}

export const mockDoctors: Doctor[] = [
  {
    id: "D001",
    name: "Dr. Suman Thakur",
    specialty: "Cardiologist",
    experience: 15,
    rating: 4.9,
    patients: 1250,
    avatar: "/doctor-avatar.png",
    availability: "Mon, Wed, Fri",
    about: "Specialized in heart diseases and cardiovascular health with over 15 years of experience.",
  },
  {
    id: "D002",
    name: "Dr. Tapan Yadav",
    specialty: "Neurologist",
    experience: 10,
    rating: 4.8,
    patients: 980,
    avatar: "/doctor-avatar.png",
    availability: "Tue, Thu, Sat",
    about: "Expert in neurological disorders and brain health.",
  },
  {
    id: "D003",
    name: "Dr. Mehak Kapoor",
    specialty: "Endocrinologist",
    experience: 12,
    rating: 4.7,
    patients: 1100,
    avatar: "/doctor-avatar.png",
    availability: "Mon, Tue, Thu",
    about: "Focused on diabetes management and hormonal disorders.",
  },
  {
    id: "D004",
    name: "Dr. Ankit Adhana",
    specialty: "Pediatrician",
    experience: 8,
    rating: 4.9,
    patients: 850,
    avatar: "/doctor-avatar.png",
    availability: "Mon, Wed, Fri",
    about: "Dedicated to children's health and development with a gentle approach.",
  },
  {
    id: "D005",
    name: "Dr. Manan Tandon",
    specialty: "General Practitioner",
    experience: 20,
    rating: 4.8,
    patients: 1500,
    avatar: "/doctor-avatar.png",
    availability: "All Days",
    about: "Experienced GP providing comprehensive primary care for all ages.",
  },
  {
    id: "D006",
    name: "Dr. Deepanshu Single",
    specialty: "Orthopedic Surgeon",
    experience: 18,
    rating: 4.9,
    patients: 920,
    avatar: "/doctor-avatar.png",
    availability: "Tue, Wed, Thu",
    about: "Specialist in bone and joint disorders, sports injuries, and orthopedic surgery.",
  },
]

export interface WidgetDefinition {
  id: string
  name: string
  icon: string
  category: string
  description: string
  normalRange: string
  tips: string[]
  historicalData?: any[]
}

export const availableWidgets: WidgetDefinition[] = [
  {
    id: "heart-rate",
    name: "Heart Rate",
    icon: "Heart",
    category: "Vitals",
    description:
      "Your heart rate measures how many times your heart beats per minute. A normal resting heart rate for adults ranges from 60 to 100 beats per minute.",
    normalRange: "60-100 BPM",
    tips: [
      "Regular exercise can help lower your resting heart rate",
      "Stay hydrated to maintain healthy heart function",
      "Manage stress through meditation or yoga",
      "Get adequate sleep (7-9 hours per night)",
    ],
    historicalData: [
      { date: "Mon", value: 115 },
      { date: "Tue", value: 125 },
      { date: "Wed", value: 118 },
      { date: "Thu", value: 122 },
      { date: "Fri", value: 120 },
      { date: "Sat", value: 117 },
      { date: "Sun", value: 119 },
    ],
  },
  {
    id: "blood-cell",
    name: "Blood Cell Count",
    icon: "Activity",
    category: "Lab Results",
    description:
      "Blood cell count measures the number of red blood cells, white blood cells, and platelets in your blood. Normal range is 4,500-11,000 cells per microliter.",
    normalRange: "4,500-11,000 uL",
    tips: [
      "Eat iron-rich foods like spinach and red meat",
      "Include vitamin B12 and folate in your diet",
      "Stay hydrated to maintain blood volume",
      "Regular check-ups help monitor blood health",
    ],
    historicalData: [
      { date: "Mon", value: 9200 },
      { date: "Tue", value: 9800 },
      { date: "Wed", value: 9500 },
      { date: "Thu", value: 9700 },
      { date: "Fri", value: 9800 },
    ],
  },
  {
    id: "water",
    name: "Hydration",
    icon: "Droplets",
    category: "Wellness",
    description:
      "Proper hydration is essential for overall health. Adults should drink about 2 liters (8 glasses) of water per day.",
    normalRange: "2L per day",
    tips: [
      "Drink water before you feel thirsty",
      "Carry a reusable water bottle",
      "Eat water-rich foods like fruits and vegetables",
      "Limit caffeine and alcohol intake",
    ],
  },
  {
    id: "blood-pressure",
    name: "Blood Pressure",
    icon: "Gauge",
    category: "Vitals",
    description:
      "Blood pressure measures the force of blood against artery walls. Normal blood pressure is less than 120/80 mmHg.",
    normalRange: "< 120/80 mmHg",
    tips: [
      "Reduce sodium intake in your diet",
      "Exercise regularly (30 minutes daily)",
      "Maintain a healthy weight",
      "Limit alcohol and quit smoking",
    ],
  },
  {
    id: "temperature",
    name: "Body Temperature",
    icon: "Thermometer",
    category: "Vitals",
    description:
      "Normal body temperature ranges from 97°F to 99°F (36.1°C to 37.2°C). Fever is typically defined as 100.4°F (38°C) or higher.",
    normalRange: "97-99°F",
    tips: [
      "Monitor temperature when feeling unwell",
      "Stay hydrated during fever",
      "Rest adequately to support immune system",
      "Consult doctor if fever persists over 3 days",
    ],
  },
  {
    id: "oxygen-level",
    name: "Oxygen Saturation",
    icon: "Wind",
    category: "Vitals",
    description: "Oxygen saturation (SpO2) measures the percentage of oxygen in your blood. Normal levels are 95-100%.",
    normalRange: "95-100%",
    tips: [
      "Practice deep breathing exercises",
      "Maintain good posture for better lung capacity",
      "Exercise regularly to improve oxygen efficiency",
      "Avoid smoking and secondhand smoke",
    ],
  },
  {
    id: "sleep",
    name: "Sleep Quality",
    icon: "Moon",
    category: "Wellness",
    description:
      "Quality sleep is crucial for health. Adults need 7-9 hours of sleep per night for optimal functioning.",
    normalRange: "7-9 hours",
    tips: [
      "Maintain a consistent sleep schedule",
      "Create a relaxing bedtime routine",
      "Keep your bedroom cool and dark",
      "Limit screen time before bed",
    ],
    historicalData: [
      { date: "Mon", value: 7 },
      { date: "Tue", value: 8 },
      { date: "Wed", value: 7.5 },
      { date: "Thu", value: 6.5 },
      { date: "Fri", value: 7.5 },
      { date: "Sat", value: 8.5 },
      { date: "Sun", value: 8 },
    ],
  },
  {
    id: "steps",
    name: "Daily Steps",
    icon: "Footprints",
    category: "Activity",
    description: "Walking is a simple way to stay active. Aim for 10,000 steps per day for optimal health benefits.",
    normalRange: "10,000 steps/day",
    tips: [
      "Take short walking breaks throughout the day",
      "Use stairs instead of elevators",
      "Park farther away from destinations",
      "Walk during phone calls when possible",
    ],
    historicalData: [
      { date: "Mon", value: 8200 },
      { date: "Tue", value: 9100 },
      { date: "Wed", value: 8500 },
      { date: "Thu", value: 7800 },
      { date: "Fri", value: 8500 },
      { date: "Sat", value: 10200 },
      { date: "Sun", value: 9500 },
    ],
  },
  {
    id: "bmi",
    name: "Body Mass Index",
    icon: "Scale",
    category: "Wellness",
    description: "BMI is a measure of body fat based on height and weight. A healthy BMI ranges from 18.5 to 24.9.",
    normalRange: "18.5-24.9",
    tips: [
      "Maintain a balanced diet",
      "Exercise regularly (cardio and strength training)",
      "Monitor portion sizes",
      "Consult a nutritionist for personalized advice",
    ],
  },
  {
    id: "glucose",
    name: "Blood Glucose",
    icon: "Candy",
    category: "Lab Results",
    description: "Blood glucose measures sugar levels in your blood. Normal fasting glucose is 70-100 mg/dL.",
    normalRange: "70-100 mg/dL",
    tips: [
      "Eat balanced meals with complex carbohydrates",
      "Exercise regularly to improve insulin sensitivity",
      "Monitor carbohydrate intake",
      "Maintain a healthy weight",
    ],
  },
]

export interface SupplementDetail {
  id: string
  name: string
  image: string
  dosage: string
  frequency: string
  benefits: string[]
  bestTime: string
  sideEffects: string
}

export const supplementDetails: SupplementDetail[] = [
  {
    id: "01",
    name: "Fish Oil",
    image: "/fish-oil-supplement.jpg",
    dosage: "1000mg",
    frequency: "Once daily",
    benefits: [
      "Supports heart health and reduces inflammation",
      "Improves brain function and memory",
      "Helps maintain healthy cholesterol levels",
      "Supports joint health and mobility",
    ],
    bestTime: "With meals (morning or evening)",
    sideEffects: "May cause fishy aftertaste. Take with food to minimize.",
  },
  {
    id: "02",
    name: "Vitamin B",
    image: "/vitamin-b-supplement.jpg",
    dosage: "100mg",
    frequency: "Once daily",
    benefits: [
      "Boosts energy levels and reduces fatigue",
      "Supports nervous system function",
      "Helps convert food into energy",
      "Improves mood and cognitive function",
    ],
    bestTime: "Morning with breakfast",
    sideEffects: "Generally well-tolerated. May cause bright yellow urine.",
  },
  {
    id: "03",
    name: "Stamina Booster",
    image: "/stamina-supplement.jpg",
    dosage: "500mg",
    frequency: "Twice daily",
    benefits: [
      "Increases physical endurance and stamina",
      "Reduces exercise-induced fatigue",
      "Supports muscle recovery after workouts",
      "Enhances overall athletic performance",
    ],
    bestTime: "30 minutes before exercise",
    sideEffects: "May cause mild jitteriness. Start with lower dose.",
  },
  {
    id: "04",
    name: "Blood Booster",
    image: "/blood-supplement.jpg",
    dosage: "65mg",
    frequency: "Once daily",
    benefits: [
      "Increases red blood cell production",
      "Prevents and treats iron deficiency anemia",
      "Improves oxygen transport in the body",
      "Reduces fatigue and weakness",
    ],
    bestTime: "Morning on empty stomach",
    sideEffects: "May cause constipation. Increase water intake.",
  },
  {
    id: "05",
    name: "Skin Medication",
    image: "/skin-medication.jpg",
    dosage: "Apply twice",
    frequency: "Twice daily",
    benefits: [
      "Improves skin texture and appearance",
      "Reduces inflammation and redness",
      "Promotes skin healing and regeneration",
      "Protects against environmental damage",
    ],
    bestTime: "Morning and evening after cleansing",
    sideEffects: "May cause mild irritation initially. Do patch test first.",
  },
  {
    id: "06",
    name: "Bone Medication",
    image: "/bone-supplement.jpg",
    dosage: "600mg",
    frequency: "Once daily",
    benefits: [
      "Strengthens bones and prevents osteoporosis",
      "Improves calcium absorption",
      "Supports dental health",
      "Reduces risk of fractures",
    ],
    bestTime: "Evening with dinner",
    sideEffects: "Take with vitamin D for better absorption.",
  },
]

export interface DoctorAppointmentDetail {
  id: number
  name: string
  specialty: string
  date: string
  avatar: string
  location: string
  time: string
  duration: string
  type: string
  notes: string
  phone: string
  email: string
}

export const doctorAppointmentDetails: DoctorAppointmentDetail[] = [
  {
    id: 1,
    name: "Dr. Suman Thakur",
    specialty: "Cardiologist",
    date: "15 Nov 2024",
    avatar: "/doctor-avatar.png",
    location: "Swasth Heart Center, 3rd Floor",
    time: "10:00 AM",
    duration: "45 minutes",
    type: "Cardiac Consultation",
    notes: "Follow-up for heart health monitoring. Bring previous ECG reports.",
    phone: "+91 98765 43210",
    email: "dr.suman@swasth.id",
  },
  {
    id: 2,
    name: "Dr. Tapan Yadav",
    specialty: "Neurologist",
    date: "2 Nov 2024",
    avatar: "/doctor-avatar.png",
    location: "Swasth Neuro Clinic, Ground Floor",
    time: "2:00 PM",
    duration: "30 minutes",
    type: "Neurological Assessment",
    notes: "Routine neurological examination.",
    phone: "+91 98765 43211",
    email: "dr.tapan@swasth.id",
  },
  {
    id: 3,
    name: "Dr. Mehak Kapoor",
    specialty: "Endocrinologist",
    date: "13 Oct 2024",
    avatar: "/doctor-avatar.png",
    location: "Swasth Diabetes Center, 1st Floor",
    time: "11:30 AM",
    duration: "30 minutes",
    type: "Diabetes Management",
    notes: "Blood sugar monitoring and prescription renewal.",
    phone: "+91 98765 43212",
    email: "dr.mehak@swasth.id",
  },
  {
    id: 4,
    name: "Dr. Ankit Adhana",
    specialty: "Pediatrician",
    date: "11 Aug 2024",
    avatar: "/doctor-avatar.png",
    location: "Swasth Children's Clinic, 4th Floor",
    time: "3:00 PM",
    duration: "60 minutes",
    type: "Pediatric Checkup",
    notes: "Comprehensive child health examination. Fasting not required.",
    phone: "+91 98765 43213",
    email: "dr.ankit@swasth.id",
  },
]
