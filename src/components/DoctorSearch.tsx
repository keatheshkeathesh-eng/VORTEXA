import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, SlidersHorizontal, Stethoscope, Star, Award, MapPin, Calendar, 
  Video, DollarSign, Clock, CheckCircle2, ChevronRight, MessageSquare, Phone, Map, Globe
} from "lucide-react";
import { Doctor, Appointment } from "../types";

interface DoctorSearchProps {
  onAppointmentBooked: (appmt: Appointment) => void;
}

const CONSTANT_DOCTORS: Doctor[] = [
  {
    id: "doc_1",
    name: "Dr. Rachel Green",
    photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
    specialization: "Cardiologist",
    experience: 12,
    hospital: "Bellevue Cardiovascular Care Centre",
    about: "Dr. Rachel Green is an esteemed senior cardiac consultant specialized in managing essential arterial hypertension, rhythm analysis, and lipid profile modifications.",
    rating: 4.9,
    reviews: [
      { reviewer: "Johnathan Doe", stars: 5, comment: "Extremely helpful explanation of my cardiovascular stress. Recommeded!", date: "2026-06-01" },
      { reviewer: "Sarah Smith", stars: 4, comment: "Superb clinical advice on sodium management.", date: "2026-05-18" }
    ],
    consultationFee: 120,
    availableDays: ["Monday", "Wednesday", "Friday"],
    availableToday: true,
    onlineConsultation: true,
    physicalConsultation: true,
    languages: ["English", "Spanish"],
    insuranceAccepted: ["Blue Shield", "United Health", "MetLife"]
  },
  {
    id: "doc_2",
    name: "Dr. James Carter",
    photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
    specialization: "Pediatrician",
    experience: 8,
    hospital: "Children’s Memorial Hospital",
    about: "Dr. James Carter offers complete child developmental and allergy diagnosis. Highly popular for child care counseling and immunizations.",
    rating: 4.8,
    reviews: [
      { reviewer: "Grace Hopper", stars: 5, comment: "He was very gentle and professional with our toddler.", date: "2026-06-10" }
    ],
    consultationFee: 95,
    availableDays: ["Tuesday", "Thursday"],
    availableToday: false,
    onlineConsultation: true,
    physicalConsultation: true,
    languages: ["English", "French"],
    insuranceAccepted: ["United Health", "Aetna"]
  },
  {
    id: "doc_3",
    name: "Dr. Sophia Martinez",
    photoUrl: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200",
    specialization: "General Physician",
    experience: 15,
    hospital: "West End Family Practice",
    about: "Specialized in internal medical checkups, diabetic screening tables, and vitamin deficiency recovery.",
    rating: 4.7,
    reviews: [],
    consultationFee: 75,
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    availableToday: true,
    onlineConsultation: true,
    physicalConsultation: true,
    languages: ["English", "Spanish", "Portuguese"],
    insuranceAccepted: ["Cigna", "Humana", "Blue Shield"]
  }
];

export default function DoctorSearch({ onAppointmentBooked }: DoctorSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [sortBy, setSortBy] = useState<"rating" | "fee" | "experience">("rating");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  
  // Booking Form States
  const [bookingDate, setBookingDate] = useState("2026-06-25");
  const [bookingTime, setBookingTime] = useState("10:00");
  const [bookingType, setBookingType] = useState<"Video" | "Physical">("Video");
  const [isBookedSuccess, setIsBookedSuccess] = useState(false);

  const specialties = ["All", "Cardiologist", "Pediatrician", "General Physician"];

  const filteredDoctors = CONSTANT_DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "All" || doc.specialization === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  }).sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "fee") return a.consultationFee - b.consultationFee;
    return b.experience - a.experience;
  });

  const handleConfirmReservation = () => {
    if (!selectedDoctor) return;

    const newAppointment: Appointment = {
      id: "appmt_" + Math.random().toString(36).substr(2, 9),
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialization: selectedDoctor.specialization,
      date: bookingDate,
      time: bookingTime,
      type: bookingType,
      hospitalName: selectedDoctor.hospital,
      status: "Upcoming",
      googleCalendarSynced: true,
    };

    onAppointmentBooked(newAppointment);
    setIsBookedSuccess(true);
    setTimeout(() => {
      setIsBookedSuccess(false);
      setSelectedDoctor(null);
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-6" id="doctor-search-segment">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold">certified sanctuary practitioners</span>
          <h3 className="text-2xl font-light text-foreground font-serif mt-0.5 lowercase">trusted <span className="font-semibold text-primary">clinical partners</span></h3>
          <p className="text-muted text-xs mt-1.5 leading-relaxed">Book certified practitioners, sync with Google calendar timeline, and schedule video appointments.</p>
        </div>

        {/* Sorting Toggles */}
        <div className="flex flex-wrap gap-2">
          {specialties.map(spec => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`h-9 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                selectedSpecialty === spec 
                  ? "bg-primary text-background" 
                  : "bg-white text-muted border border-border hover:bg-secondary"
              }`}
            >
              {spec === "All" ? "All Specialties" : spec}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search by practitioner name, specialization, facility..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 bg-white border border-border outline-none rounded-xl pl-11 pr-4 text-xs text-foreground placeholder-muted focus:border-primary transition-colors"
          />
        </div>

        <button
          onClick={() => setShowFilters(prev => !prev)}
          className={`h-12 px-5 rounded-xl border flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
            showFilters ? "border-primary bg-secondary text-primary" : "border-border bg-white text-foreground hover:bg-secondary"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span>Sort Options</span>
        </button>
      </div>

      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-secondary border border-border rounded-2xl flex gap-4"
        >
          <div>
            <span className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">Priority Metric</span>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "High Rating", key: "rating" },
                { label: "Lower Fee", key: "fee" },
                { label: "Experience Years", key: "experience" }
              ].map(opt => (
                <button
                  key={opt.key}
                  onClick={() => setSortBy(opt.key as any)}
                  className={`h-8 px-3 rounded-lg text-[10px] font-mono uppercase tracking-wider font-bold transition-all ${
                    sortBy === opt.key ? "bg-white text-primary border border-border/80 shadow-xs" : "text-muted hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Grid of Doctors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white border border-border hover:border-primary/40 rounded-3xl p-6 flex flex-col justify-between transition-all group relative shadow-xs">
            <div>
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary border border-border flex-shrink-0 relative">
                  <img src={doctor.photoUrl} alt={doctor.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  {doctor.availableToday && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-primary border-2 border-white" title="Available Today"></span>
                  )}
                </div>

                <div>
                  <h4 className="font-serif text-base font-normal text-foreground group-hover:text-primary transition-all lowercase">{doctor.name}</h4>
                  <p className="text-primary text-xs font-mono font-bold uppercase tracking-wider mt-0.5">{doctor.specialization}</p>

                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-foreground">{doctor.rating}</span>
                    <span className="text-xs text-muted font-mono uppercase tracking-wider">({doctor.reviews.length} reviews)</span>
                  </div>
                </div>
              </div>

              <p className="text-muted text-xs leading-relaxed mt-4 line-clamp-2">
                {doctor.about}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-mono text-muted block uppercase tracking-wider font-bold">Consultation Fee</span>
                <span className="text-base font-light text-foreground flex items-center">${doctor.consultationFee}</span>
              </div>

              <button
                onClick={() => setSelectedDoctor(doctor)}
                className="h-10 px-4 bg-secondary hover:bg-primary hover:text-background text-foreground rounded-full text-xs font-semibold uppercase tracking-wider border border-border hover:border-primary transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Book Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* APPOINTMENT BOOKING DIALOG MODAL */}
      <AnimatePresence>
        {selectedDoctor && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-border shadow-md rounded-3xl p-6 sm:p-8 max-w-md w-full relative"
            >
              {isBookedSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-light text-foreground font-serif uppercase">Synced With Calendar!</h3>
                  <p className="text-xs text-muted mt-2.5 leading-relaxed">
                    Consultation successfully scheduled with {selectedDoctor.name}. A notification reminder will be dispatched 30 mins prior to the slot.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex gap-4 items-center">
                    <img
                      src={selectedDoctor.photoUrl}
                      alt={selectedDoctor.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover bg-secondary border border-border"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-medium text-foreground lowercase">{selectedDoctor.name}</h3>
                      <p className="text-xs text-primary font-mono font-bold uppercase tracking-wider mt-0.5">{selectedDoctor.specialization}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">Consultation Method</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: "Online Session", key: "Video" },
                          { label: "Physical Venue", key: "Physical" }
                        ].map(opt => (
                          <button
                            key={opt.key}
                            onClick={() => setBookingType(opt.key as any)}
                            className={`h-11 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                              bookingType === opt.key 
                                ? "border-primary bg-secondary text-primary" 
                                : "border-border bg-white text-muted hover:text-foreground"
                            }`}
                          >
                            <Video className="w-4 h-4 text-primary" />
                            <span>{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">Target Date</label>
                        <input
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-3 text-xs text-foreground font-sans text-placeholder-muted"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">Slot Hour</label>
                        <select
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-3 text-xs text-foreground font-sans pr-4"
                        >
                          {["09:00", "10:00", "11:30", "14:00", "15:30", "17:00"].map(t => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Booking controls */}
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => setSelectedDoctor(null)}
                      className="flex-1 h-12 rounded-full bg-white border border-border hover:bg-secondary text-muted text-xs font-semibold uppercase tracking-wider cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmReservation}
                      className="flex-1 h-12 bg-primary text-background rounded-full font-semibold text-xs uppercase tracking-wider cursor-pointer hover:opacity-95"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
