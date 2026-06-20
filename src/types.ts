export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodGroup: "A+" | "A-" | "B+" | "B-" | "O+" | "O-" | "AB+" | "AB-";
  height: number; // in cm
  weight: number; // in kg
  allergies: string[];
  medicalConditions: string[];
  emergencyContacts: EmergencyContact[];
  insuranceProvider: string;
  insurancePolicyNum: string;
  relationship?: "Self" | "Father" | "Mother" | "Child" | "Spouse" | "Grandparent";
  avatarUrl?: string;
  pinCode?: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Medicine {
  id: string;
  name: string;
  strength: string; // e.g., "500 mg"
  morningCount: number; // number of pills in morning
  afternoonCount: number; // number of pills in afternoon
  nightCount: number; // number of pills in night
  beforeFood: boolean;
  startDate: string;
  endDate: string;
  reminderToggle: boolean;
  stockLeft: number;
  totalStock: number;
  completedPercent: number;
  missedPercent: number;
  refillReminder: boolean;
  category?: string; // e.g., "Cardiovascular", "Antibiotics"
}

export interface Prescription {
  id: string;
  doctorName: string;
  hospitalName: string;
  hospitalAddress?: string;
  date: string;
  diagnosis: string;
  symptoms: string[];
  medicines: {
    name: string;
    dosage: string;
    frequency: string; // morning, afternoon, night, or special
    duration: string;
    beforeFood: boolean;
  }[];
  labTests: string[];
  followUpDate?: string;
  doctorSignatureUrl?: string;
  fileUrl?: string;
  fileName?: string;
  fileType: "Prescription" | "Blood Report" | "X-Ray" | "MRI" | "CT Scan" | "Clinic Bill" | "Insurance Claim" | "Vaccination Certificate";
  isArchived?: boolean;
  isFavorite?: boolean;
  aiAnalysis?: AIAnalysis;
}

export interface AIAnalysis {
  summary?: string;
  diagnosisExplanation: string;
  medicineExplanation: any;
  sideEffects?: string[];
  drugInteractions: string[];
  duplicateMedsWarnings: string[];
  lifestyleAdvice?: string[];
  foodRestrictions: string[];
  exerciseSuggestions: string[];
  doctorQuestions: string[];
  abnormalAlerts?: string[];
  warnings?: string[];
  dosageExplanation?: string;
}

export interface HealthMetric {
  id: string;
  date: string;
  bloodPressureSys: number; // mmHg
  bloodPressureDia: number; // mmHg
  bloodSugar: number; // mg/dL
  weight: number; // kg
  bmi: number;
  pulseRate: number; // bpm
  hemoglobin: number; // g/dL
  cholesterol: number; // mg/dL
  vitaminD: number; // ng/mL
  vitaminB12: number; // pg/mL
}

export interface HealthTimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: "visit" | "prescription" | "report" | "medication" | "milestone";
  iconName: string;
  linkedId?: string; // Links back to prescription/appointment/report
}

export interface Doctor {
  id: string;
  name: string;
  photoUrl: string;
  specialization: string;
  experience: number; // years
  hospital: string;
  about: string;
  rating: number;
  reviews: { reviewer: string; stars: number; comment: string; date: string }[];
  consultationFee: number;
  availableDays: string[]; // e.g. ["Monday", "Wednesday", "Friday"]
  availableToday: boolean;
  onlineConsultation: boolean;
  physicalConsultation: boolean;
  languages: string[];
  insuranceAccepted: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  type: "Video" | "Physical";
  hospitalName: string;
  status: "Upcoming" | "Completed" | "Cancelled";
  googleCalendarSynced: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  type?: "medicine" | "appointment" | "prescription" | "tip" | "system";
  category?: string;
  time?: string;
  timestamp?: string;
  isRead: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
