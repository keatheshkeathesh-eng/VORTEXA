import React, { useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { 
  Stethoscope, Users, DollarSign, Calendar, FileText, CheckCircle2, Star, 
  Plus, Trash2, ShieldCheck, Heart, User 
} from "lucide-react";
import { Doctor, Appointment, Prescription, Medicine } from "../types";

interface DoctorDashboardProps {
  doctorProfile: { name: string; speciality: string; avatarUrl: string; licenseNumber?: string };
  appointments: Appointment[];
  prescriptions: Prescription[];
  onAddPrescription: (p: Prescription) => void;
}

const EARNINGS_DATA = [
  { day: "Mon", patients: 8, earnings: 960 },
  { day: "Tue", patients: 12, earnings: 1440 },
  { day: "Wed", patients: 10, earnings: 1200 },
  { day: "Thu", patients: 15, earnings: 1800 },
  { day: "Fri", patients: 14, earnings: 1680 },
  { day: "Sat", patients: 5, earnings: 600 }
];

export default function DoctorDashboard({ doctorProfile, appointments, prescriptions, onAddPrescription }: DoctorDashboardProps) {
  const [patientName, setPatientName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [doctorNotes, setDoctorNotes] = useState("");
  const [medicines, setMedicines] = useState<any[]>([
    { name: "Metformin", dosage: "500mg", frequency: "Morning", beforeFood: false, duration: "30 Days" }
  ]);
  const [labTests, setLabTests] = useState<string>("");
  const [isPrescriptionDraftCreated, setIsPrescriptionDraftCreated] = useState(false);

  const activeAppointments = appointments.filter(a => a.status === "Upcoming");

  // Push new row in medicine prescriptions draft table
  const handleAddMedicineRow = () => {
    setMedicines(prev => [...prev, { name: "", dosage: "", frequency: "Morning", beforeFood: false, duration: "" }]);
  };

  const handleUpdateMedicineRow = (idx: number, key: string, val: any) => {
    setMedicines(prev => prev.map((med, i) => i === idx ? { ...med, [key]: val } : med));
  };

  const handleRemoveMedicineRow = (idx: number) => {
    setMedicines(prev => prev.filter((_, i) => i !== idx));
  };

  const handleAuthorizePrescription = () => {
    if (!patientName.trim() || !diagnosis.trim()) return;

    // Compile into complete clinical prescription records
    const finalPrescription: Prescription = {
      id: "p_doc_" + Date.now().toString().slice(-6),
      doctorName: doctorProfile.name,
      hospitalName: "Bellevue Cardiovascular Care Centre",
      hospitalAddress: "450 Medical Heights, East Corridor",
      date: new Date().toISOString().split("T")[0],
      diagnosis: diagnosis,
      symptoms: symptoms.split(",").map(s => s.trim()).filter(Boolean),
      medicines: medicines.map(m => ({
        name: m.name,
        dosage: m.dosage || "500 mg",
        frequency: m.frequency,
        beforeFood: m.beforeFood,
        duration: m.duration || "14 Days"
      })),
      labTests: labTests.split(",").map(t => t.trim()).filter(Boolean),
      fileName: `Prescription_${patientName.replace(/\s+/g, "_")}.pdf`,
      fileType: "Prescription",
      isFavorite: false,
      isArchived: false,
      aiAnalysis: {
        diagnosisExplanation: "Clinical observation based on chronic observations.",
        medicineExplanation: medicines.map(m => `${m.name}: Antidiabetic/Hypertension regulator.`).join("\n"),
        sideEffects: ["Mild dizziness", "Digestive adaptations"],
        drugInteractions: ["No immediate dual interaction flagged in existing catalog."],
        duplicateMedsWarnings: [],
        warnings: [],
        dosageExplanation: "Verify glucose counts daily before breakfast schedule.",
        foodRestrictions: ["Refrain from refined glycogen intake."],
        exerciseSuggestions: ["Brisk walking 30 mins each sunset."],
        doctorQuestions: ["Have you tracked any insulin resistance symptoms during morning intervals?"]
      }
    };

    onAddPrescription(finalPrescription);
    setIsPrescriptionDraftCreated(true);

    // Reset Composer values
    setTimeout(() => {
      setIsPrescriptionDraftCreated(false);
      setPatientName("");
      setDiagnosis("");
      setSymptoms("");
      setDoctorNotes("");
      setLabTests("");
      setMedicines([{ name: "Metformin", dosage: "500mg", frequency: "Morning", beforeFood: false, duration: "30 Days" }]);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-8" id="doctor-dashboard-grid">
      
      {/* 4 Cards Stats layout */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Consultations", val: activeAppointments.length, unit: "appointed", icon: Users },
          { label: "Pending Analyzed Reports", val: 3, unit: "reports", icon: FileText },
          { label: "Weekly Clinic Value", val: "$7,680", unit: "collected", icon: DollarSign },
          { label: "Client Practice Score", val: "4.9", unit: "out of 5", icon: Star }
        ].map(item => (
          <div key={item.label} className="p-5 bg-white border border-border rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-mono text-muted uppercase tracking-wider font-semibold">{item.label}</span>
              <item.icon className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-light font-sans text-foreground">{item.val}</span>
              <span className="text-[10px] font-mono text-muted uppercase tracking-wider">{item.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: APPOINTMENTS LIST */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-white border border-border rounded-3xl p-6 h-80 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold mb-4">Practice Queue</span>
              
              <div className="flex flex-col gap-3 overflow-y-auto max-h-48 no-scrollbar pr-1">
                {activeAppointments.length === 0 ? (
                  <div className="text-center py-10 text-muted text-xs">
                    No clinical patients queued currently.
                  </div>
                ) : (
                  activeAppointments.map(app => (
                    <div key={app.id} className="p-3 bg-secondary rounded-xl border border-border flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center text-primary">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-semibold text-foreground">{app.doctorName || "Patient Session"}</h5>
                          <span className="text-[9px] text-muted block mt-0.5 font-mono uppercase tracking-wider">{app.type} consultation</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 bg-white text-primary border border-border rounded-full text-[9px] font-semibold font-mono">
                        {app.time}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="text-[10px] text-muted font-mono text-center flex items-center justify-center gap-1.5 border-t border-border/50 pt-3">
              <span>Ready for active clinical feeds.</span>
            </div>
          </div>

          {/* Earnings Graph Widget */}
          <div className="bg-white border border-border rounded-3xl p-6 h-[230px] shadow-sm">
            <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold mb-4">Patient Traffic (Weekly)</span>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EARNINGS_DATA}>
                  <XAxis dataKey="day" stroke="#7A8B6F" fontSize={9} tickLine={false} />
                  <Bar dataKey="patients" fill="#4A6741" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PRESCRIPTION WRITER COMPOSER Form */}
        <div className="lg:col-span-2 bg-white border border-border rounded-3xl p-6 flex flex-col gap-6 shadow-sm">
          <div>
            <h3 className="text-xl font-light text-foreground font-serif uppercase">Prescription Dispatch Board</h3>
            <p className="text-muted text-xs mt-1.5">Compose and authorize premium clinical medical certificates with instant chemical extracts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase tracking-wider font-semibold">Recipient Patient Name</label>
              <input
                type="text"
                placeholder="e.g. Rachel Green"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-xs text-foreground text-placeholder-muted"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase tracking-wider font-semibold">Diagnosed Condition</label>
              <input
                type="text"
                placeholder="e.g. Essential Arterial Hypertension"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-xs text-foreground text-placeholder-muted"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase tracking-wider font-semibold">Identified Symptoms (Separated by commas)</label>
              <input
                type="text"
                placeholder="e.g. High intensity headaches, morning fatigues"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-xs text-foreground text-placeholder-muted"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase tracking-wider font-semibold">Required Lab Checks (Separated by commas)</label>
              <input
                type="text"
                placeholder="e.g. Fasting glucose check, CBC"
                value={labTests}
                onChange={(e) => setLabTests(e.target.value)}
                className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-xs text-foreground text-placeholder-muted"
              />
            </div>
          </div>

          {/* PRESCRIPTION DRUG LIST COMPOUND */}
          <div>
            <div className="flex justify-between items-center mb-4 border-b border-border/40 pb-3">
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-bold">Compound Schedules ({medicines.length})</span>
              <button
                onClick={handleAddMedicineRow}
                className="text-[10px] text-primary hover:opacity-80 font-bold flex items-center gap-1.5 font-mono uppercase tracking-wider"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Compound Record</span>
              </button>
            </div>

            <div className="flex flex-col gap-3.5 max-h-[160px] overflow-y-auto pr-1">
              {medicines.map((med, idx) => (
                <div key={idx} className="p-3.5 bg-secondary rounded-2xl border border-border flex flex-wrap sm:flex-nowrap gap-3 items-center">
                  <input
                    type="text"
                    placeholder="Chemical active (e.g. Metformin)"
                    value={med.name}
                    onChange={(e) => handleUpdateMedicineRow(idx, "name", e.target.value)}
                    className="flex-1 h-9 bg-white border border-border outline-none rounded-lg px-2.5 text-xs text-foreground"
                  />
                  <input
                    type="text"
                    placeholder="500mg"
                    value={med.dosage}
                    onChange={(e) => handleUpdateMedicineRow(idx, "dosage", e.target.value)}
                    className="w-18 h-9 bg-white border border-border outline-none rounded-lg px-2.5 text-xs text-foreground"
                  />
                  <select
                    value={med.frequency}
                    onChange={(e) => handleUpdateMedicineRow(idx, "frequency", e.target.value)}
                    className="h-9 bg-white border border-border rounded-lg text-xs text-foreground pr-4"
                  >
                    {["Morning", "Afternoon", "Night", "Twice Daily", "Daily"].map(f => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  
                  <div className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={med.beforeFood}
                      onChange={(e) => handleUpdateMedicineRow(idx, "beforeFood", e.target.checked)}
                      className="w-4 h-4 rounded border-border bg-white text-primary focus:ring-primary accent-primary"
                    />
                    <span className="text-[9px] text-muted font-mono uppercase font-bold tracking-wide">Empty Stomach</span>
                  </div>

                  <input
                    type="text"
                    placeholder="30 Days"
                    value={med.duration}
                    onChange={(e) => handleUpdateMedicineRow(idx, "duration", e.target.value)}
                    className="w-18 h-9 bg-white border border-border outline-none rounded-lg px-2.5 text-xs text-foreground"
                  />

                  {medicines.length > 1 && (
                    <button
                      onClick={() => handleRemoveMedicineRow(idx)}
                      className="p-2 text-rose-700 hover:text-rose-800 transition-all ml-auto cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleAuthorizePrescription}
            disabled={!patientName.trim() || !diagnosis.trim() || isPrescriptionDraftCreated}
            className="w-full h-12 bg-primary rounded-full text-background font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 transition-all disabled:opacity-45 cursor-pointer"
          >
            {isPrescriptionDraftCreated ? (
              <>
                <CheckCircle2 className="w-4.5 h-4.5 text-background" />
                <span>Authorized & Dispatched</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4.5 h-4.5" />
                <span>Authorize Prescription Transcript</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
