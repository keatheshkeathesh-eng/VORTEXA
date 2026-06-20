import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Calendar, FileText, Bell, Users, ShieldAlert, CheckCircle2, AlertOctagon,
  ChevronRight, ArrowUpRight, Search, Activity, Bot, Plus, Star, MapPin, Map, Navigation, QrCode
} from "lucide-react";
import { UserProfile, Medicine, Appointment, Prescription, NotificationItem } from "../types";

interface PatientDashboardProps {
  profile: UserProfile;
  medicines: Medicine[];
  appointments: Appointment[];
  notifications: NotificationItem[];
  prescriptions: Prescription[];
  onAddMedicine: (m: Medicine) => void;
  onNavigateToTab: (tab: string) => void;
  onSwitchProfile: (relation: string) => void;
}

const FAMILY_PRESETS = [
  { name: "My Account", relationship: "Self", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" },
  { name: "Robert Green", relationship: "Father", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" },
  { name: "Linda Green", relationship: "Mother", avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150" }
];

export default function PatientDashboard({ 
  profile, medicines, appointments, notifications, prescriptions, onAddMedicine, onNavigateToTab, onSwitchProfile 
}: PatientDashboardProps) {
  const [activeFamily, setActiveFamily] = useState("Self");
  const [sosActive, setSosActive] = useState(false);
  const [sosLoading, setSosLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Complete a medicine pill dose
  const handleTickPill = (id: string) => {
    const target = medicines.find(m => m.id === id);
    if (target && target.stockLeft > 0) {
      target.stockLeft -= 1;
      target.completedPercent = Math.min(100, Math.round(((target.totalStock - target.stockLeft) / target.totalStock) * 100));
    }
  };

  const triggerSOS = () => {
    setSosLoading(true);
    setTimeout(() => {
      setSosLoading(false);
      setSosActive(prev => !prev);
    }, 1500);
  };

  // Filtered lists for simple home view
  const activeMeds = (medicines || []).slice(0, 3);
  const nextAppointment = (appointments || []).find(a => a.status === "Upcoming");
  const recentPrescription = (prescriptions || []).slice(-1)[0];
  const unreadCount = (notifications || []).filter(n => !n.isRead).length;

  return (
    <div className="flex flex-col gap-8" id="patient-home-dashboard-grid">
      
      {/* Dynamic Emergency SOS Overlay Portal */}
      <AnimatePresence>
        {sosActive && (
          <div className="fixed inset-0 bg-[#341F1F]/90 backdrop-blur-md z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-[#DDD5C8] rounded-3xl p-8 max-w-md w-full relative text-center flex flex-col gap-6 shadow-xl"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#DDD5C8]/40 flex items-center justify-center animate-pulse">
                <AlertOctagon className="w-8 h-8 text-rose-700" />
              </div>

              <div>
                <h3 className="text-xl font-light text-[#2D3B2D] tracking-tight uppercase">Emergency Active</h3>
                <p className="text-xs text-muted mt-2 max-w-sm mx-auto leading-relaxed">
                  Real-time distress signals initialized for emergency responders and personal emergency care contacts. This simulation is active.
                </p>
              </div>

              {/* Patient Emergency Medical Ledger */}
              <div className="p-5 bg-secondary rounded-2xl border border-border text-left">
                <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold mb-3">Critical Medical Card</span>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-muted block font-mono text-[9px] uppercase tracking-wide">Donor Blood</span>
                    <span className="font-semibold text-foreground mt-0.5 block">{profile.bloodGroup}</span>
                  </div>
                  <div>
                    <span className="text-muted block font-mono text-[9px] uppercase tracking-wide">Known Allergies</span>
                    <span className="font-medium text-rose-700 mt-0.5 block">{profile.allergies.join(", ") || "None Recorded"}</span>
                  </div>
                  <div className="col-span-2 border-t border-border pt-3 mt-1">
                    <span className="text-muted block font-mono text-[9px] uppercase tracking-wide">Active Prescriptions</span>
                    <span className="font-medium text-foreground mt-1 block leading-relaxed">
                      {medicines.map(m => `${m.name} (${m.strength})`).join(", ") || "None"}
                    </span>
                  </div>
                </div>
              </div>

              {/* QR Code and Map Simulation card */}
              <div className="grid grid-cols-2 gap-4 text-xs text-left">
                <div className="p-4 bg-secondary rounded-xl border border-border flex flex-col items-center justify-center gap-2">
                  <span className="text-[10px] font-mono text-muted text-center uppercase tracking-wide">Emergency QR</span>
                  <QrCode className="w-12 h-12 text-foreground" />
                  <span className="text-[9px] text-muted">Scan to view allergies</span>
                </div>
                <div className="p-4 bg-secondary rounded-xl border border-border flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-muted uppercase tracking-wide block">Local Clinic</span>
                    <span className="font-semibold text-foreground mt-1 block">City Medical Centre</span>
                  </div>
                  <button className="h-9 bg-primary text-background font-medium text-[10px] uppercase tracking-wider rounded-full flex items-center justify-center gap-1 hover:opacity-90">
                    <Navigation className="w-3 h-3" />
                    <span>Route Map</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => setSosActive(false)}
                  className="w-full h-11 rounded-full bg-white border border-border text-xs uppercase tracking-wider font-semibold text-[#8B4A4A] hover:bg-secondary cursor-pointer"
                >
                  Terminate Alert State
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DASHBOARD HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-3xl border border-border shadow-sm gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden bg-secondary border border-border">
            <img src={profile.avatarUrl} alt={profile.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-semibold">Active Sanctuary Patient</span>
            <h3 className="font-light text-2xl sm:text-3xl text-foreground font-serif lowercase">hello, <span className="font-normal text-primary">{profile.name}</span></h3>
          </div>
        </div>

        {/* Home action buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={triggerSOS}
            disabled={sosLoading}
            className={`w-full sm:w-auto h-11 px-5 rounded-full font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              sosLoading 
                ? "bg-secondary text-muted cursor-wait" 
                : "bg-white hover:bg-rose-50 text-rose-700 hover:text-rose-800 border border-rose-200 cursor-pointer shadow-sm"
            }`}
          >
            <ShieldAlert className="w-4.5 h-4.5" />
            <span>{sosLoading ? "Initiating GPS..." : "Emergency SOS"}</span>
          </button>
        </div>
      </div>

      {/* FAMILY MODE SELECTION SLIDER */}
      <div className="bg-white border border-border p-6 rounded-3xl shadow-sm">
        <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold mb-4">Household Prescriptions Switch</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FAMILY_PRESETS.map(f => (
            <button
              key={f.relationship}
              onClick={() => {
                setActiveFamily(f.relationship);
                onSwitchProfile(f.relationship);
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                activeFamily === f.relationship 
                  ? "bg-secondary border-primary/40 shadow-sm text-primary font-medium" 
                  : "bg-white border-border hover:bg-secondary/40 text-muted"
              }`}
            >
              <img src={f.avatar} alt={f.name} className="w-10 h-10 rounded-full object-cover bg-secondary border border-border" />
              <div>
                <h5 className="font-semibold text-xs text-foreground">{f.name}</h5>
                <span className="text-[9px] font-mono text-muted block mt-0.5 font-bold uppercase tracking-wider">{f.relationship}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* THREE MODULE CONTENT LAYOUT ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* MODULE 1: APPOINTMENT STATUS */}
        <div className="bg-white border border-border rounded-3xl p-6 flex flex-col justify-between h-64 shadow-sm hover:border-primary/20 transition-all">
          <div>
            <div className="flex justify-between items-center border-b border-border/40 pb-3">
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-bold">Consultation Sanctuary</span>
              <Calendar className="w-4 h-4 text-primary" />
            </div>

            {nextAppointment ? (
              <div className="mt-4">
                <h4 className="font-semibold text-foreground text-sm font-sans">{nextAppointment.doctorName}</h4>
                <p className="text-xs text-muted mt-1">{nextAppointment.doctorSpecialization}</p>
                <p className="text-[11px] text-muted font-mono mt-2 uppercase tracking-wide">{nextAppointment.hospitalName}</p>
                <div className="flex items-center gap-3 mt-4 text-[11px] font-mono text-primary font-semibold">
                  <span>{nextAppointment.date}</span>
                  <span>•</span>
                  <span>{nextAppointment.time} hrs</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted mt-4 leading-relaxed">
                No active clinical consultations configured. Browse trusted therapists or healthcare practitioners to secure a booking.
              </p>
            )}
          </div>

          <button
            onClick={() => onNavigateToTab("Doctors")}
            className="w-full h-11 bg-secondary hover:bg-border/30 text-primary border border-border rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Book Consultation</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* MODULE 2: RECENT PRESCRIPTION */}
        <div className="bg-white border border-border rounded-3xl p-6 flex flex-col justify-between h-64 shadow-sm hover:border-primary/20 transition-all">
          <div>
            <div className="flex justify-between items-center border-b border-border/40 pb-3">
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-bold">Active Medicine Card</span>
              <FileText className="w-4 h-4 text-primary" />
            </div>

            {recentPrescription ? (
              <div className="mt-4">
                <h4 className="font-semibold text-foreground text-sm font-sans">{recentPrescription.doctorName}</h4>
                <p className="text-xs text-muted mt-1">Diagnosis: {recentPrescription.diagnosis}</p>
                
                {recentPrescription.aiAnalysis && recentPrescription.aiAnalysis.drugInteractions && (
                  <div className="mt-3 p-2.5 bg-rose-50/50 border border-rose-100 rounded-lg flex items-center gap-2 text-[10px] text-rose-800">
                    <AlertOctagon className="w-3.5 h-3.5 flex-shrink-0 text-rose-600" />
                    <span className="truncate">{recentPrescription.aiAnalysis.drugInteractions[0]}</span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-muted mt-4 leading-relaxed">
                Scan clinical recipes inside Reports tab to let our AI models parse and record chemical active ingredients automatically.
              </p>
            )}
          </div>

          <button
            onClick={() => onNavigateToTab("Reports")}
            className="w-full h-11 bg-secondary hover:bg-border/30 text-primary border border-border rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Scan New Report</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* MODULE 3: HEALTH SCORE CARD */}
        <div className="bg-white border border-border rounded-3xl p-6 flex flex-col justify-between h-64 relative overflow-hidden shadow-sm hover:border-primary/20 transition-all">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-xl pointer-events-none" />
          <div>
            <div className="flex justify-between items-center border-b border-border/40 pb-3">
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-bold">Sanctuary Index</span>
              <Activity className="w-4 h-4 text-primary animate-pulse" />
            </div>

            <div className="flex items-baseline gap-2 mt-4">
              <h3 className="text-4xl font-light text-foreground font-sans tracking-tight">88<span className="text-lg text-primary font-normal">/100</span></h3>
              <span className="text-[10px] font-mono text-primary uppercase tracking-wider font-semibold">Stable</span>
            </div>
            <p className="text-[11px] text-muted leading-relaxed mt-2.5">
              Your mineral levels, heart indices, and compound logs reflect a highly balanced lifestyle. Submit vital logs in the Analytics tab.
            </p>
          </div>

          <button
            onClick={() => onNavigateToTab("Profile")}
            className="w-full h-11 bg-secondary hover:bg-border/30 text-primary border border-border rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Sanctuary Profile</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* TODAY MEDS CHECKLIST */}
      <div className="bg-white border border-border rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 border-b border-border/40 pb-4">
          <div>
            <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold">Personal Daily Regime</span>
            <h4 className="font-serif text-lg font-light text-foreground mt-0.5">Active ingredients scheduled for today</h4>
          </div>
          <button
            onClick={() => onNavigateToTab("Profile")}
            className="text-xs font-semibold text-primary flex items-center gap-1.5 hover:opacity-85 transition-all font-mono uppercase tracking-wide"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Catalog</span>
          </button>
        </div>

        {activeMeds.length === 0 ? (
          <div className="text-center py-10 text-muted text-xs bg-secondary/35 rounded-2xl border border-dashed border-border">
            Your medicinal daily queue is empty. Upload prescriptions to schedule auto reminders.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeMeds.map(med => {
              const medStockPercent = Math.min(100, Math.round((med.stockLeft / med.totalStock) * 100));
              return (
                <div key={med.id} className="p-5 bg-secondary/50 rounded-2xl border border-border flex justify-between items-center group hover:border-primary/20 transition-all">
                  <div className="flex-1 pr-4">
                    <h5 className="font-semibold text-sm text-foreground group-hover:text-primary transition-all font-sans">{med.name}</h5>
                    <span className="text-[10px] font-mono text-muted mt-1 block">Strength: {med.strength} • Stocks left: {med.stockLeft} caps</span>
                    
                    <div className="flex items-center gap-2 mt-4">
                      <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                        <div className="h-full bg-primary transition-all rounded-full" style={{ width: `${medStockPercent}%` }} />
                      </div>
                      <span className="text-[9px] font-mono text-primary font-bold">{medStockPercent}% left</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTickPill(med.id)}
                    disabled={med.stockLeft === 0}
                    className="w-12 h-12 rounded-full bg-white text-primary border border-border hover:bg-primary hover:text-background hover:border-primary hover:shadow-sm font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    title="Logs completed daily dosage intake"
                  >
                    Take
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
