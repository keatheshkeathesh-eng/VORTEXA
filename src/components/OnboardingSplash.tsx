import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Fingerprint, RefreshCw, Smartphone, Key, Lock, Activity, Users, Stethoscope, ChevronRight, Check } from "lucide-react";
import { UserProfile } from "../types";

interface OnboardingSplashProps {
  onComplete: (role: "Patient" | "Doctor", profile: UserProfile) => void;
}

export default function OnboardingSplash({ onComplete }: OnboardingSplashProps) {
  const [step, setStep] = useState<"splash" | "onboarding" | "pinSetup" | "pinVerify" | "biometric" | "role" | "profileSetup">("splash");
  const [activeSlide, setActiveSlide] = useState(0);
  const [pin, setPin] = useState<string>("");
  const [confirmPin, setConfirmPin] = useState<string>("");
  const [pinError, setPinError] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<"Patient" | "Doctor" | null>(null);
  
  // Profile Setup fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bloodGroup, setBloodGroup] = useState<any>("O+");
  const [speciality, setSpeciality] = useState("Cardiologist"); // For doctors
  const [licenseNumber, setLicenseNumber] = useState(""); // For doctors

  const slides = [
    {
      title: "Your Secure AI Health Vault",
      description: "MediVault AI acts as your private clinical vault. Store prescriptions, reports, medications, and scans with refined grade security.",
      icon: ShieldCheck,
      color: "bg-secondary",
      iconColor: "text-primary",
    },
    {
      title: "Botanical AI-powered Document Extraction",
      description: "Simply snap or upload any medical document or recipe. Our smart model extracts insights, schedules refills, and alerts you instantly of interaction warnings.",
      icon: RefreshCw,
      color: "bg-secondary",
      iconColor: "text-primary",
    },
    {
      title: "Refined Health Companion Dialogue",
      description: "Discuss lab value anomalies, reports, organic parameters, and professional guidelines with fully integrated smart context.",
      icon: Activity,
      color: "bg-secondary",
      iconColor: "text-primary",
    },
  ];

  useEffect(() => {
    if (step === "splash") {
      const timer = setTimeout(() => {
        setStep("onboarding");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleNextSlide = () => {
    if (activeSlide < slides.length - 1) {
      setActiveSlide(prev => prev + 1);
    } else {
      setStep("pinSetup");
    }
  };

  const handlePinNum = (num: string) => {
    if (step === "pinSetup") {
      if (pin.length < 6) {
        setPin(prev => prev + num);
        setPinError("");
      }
    } else if (step === "pinVerify") {
      if (confirmPin.length < 6) {
        setConfirmPin(prev => prev + num);
        setPinError("");
      }
    }
  };

  const handleBackspace = () => {
    if (step === "pinSetup") {
      setPin(prev => prev.slice(0, -1));
    } else if (step === "pinVerify") {
      setConfirmPin(prev => prev.slice(0, -1));
    }
  };

  useEffect(() => {
    if (step === "pinSetup" && pin.length === 6) {
      setTimeout(() => {
        setStep("pinVerify");
      }, 300);
    }
  }, [pin, step]);

  useEffect(() => {
    if (step === "pinVerify" && confirmPin.length === 6) {
      if (pin === confirmPin) {
        setTimeout(() => {
          setStep("biometric");
        }, 300);
      } else {
        setPinError("PIN codes do not match! Please reset.");
        setConfirmPin("");
        setPin("");
        setStep("pinSetup");
      }
    }
  }, [confirmPin, step, pin]);

  const handleBiometricSimulate = () => {
    setStep("role");
  };

  const handleCreateProfile = () => {
    if (!name.trim()) return;

    const mockProfile: UserProfile = {
      id: "u1_" + Math.random().toString(36).substr(2, 9),
      name: name,
      email: "keatheshkeathesh@gmail.com",
      phone: phone || "+1 (555) 321-4560",
      bloodGroup: selectedRole === "Patient" ? bloodGroup : "O+",
      height: 178,
      weight: 74,
      allergies: selectedRole === "Patient" ? ["Pollen", "Penicillin"] : [],
      medicalConditions: selectedRole === "Patient" ? ["Occasional Hypertension"] : [],
      emergencyContacts: [
        { name: "Johnathan Doe", relationship: "Spouse", phone: "+1 (555) 789-1234" }
      ],
      insuranceProvider: "Blue Shield Mutual",
      insurancePolicyNum: "BS-889-1029-AI",
      relationship: "Self",
      avatarUrl: selectedRole === "Doctor" 
        ? "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200"
        : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      pinCode: pin,
    };

    if (selectedRole) {
      onComplete(selectedRole, mockProfile);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between p-8 overflow-hidden relative font-sans" id="auth-onboarding-container">
      {/* Editorial Decorative Herb Watermarks */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-muted/5 blur-[120px] pointer-events-none" />

      {/* 1. SPLASH SCREEN */}
      <AnimatePresence mode="wait">
        {step === "splash" && (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center text-center"
            id="splash-view"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { type: "spring", stiffness: 80 } }}
              className="w-20 h-20 rounded-full bg-secondary border border-border flex items-center justify-center shadow-sm mb-8"
            >
              <ShieldCheck className="w-10 h-10 text-primary" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
              className="text-4xl sm:text-5xl font-light tracking-tight text-foreground font-serif lowercase mb-2"
            >
              medi<span className="font-semibold text-primary">vault</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
              className="text-muted font-mono text-[10px] uppercase tracking-widest"
            >
              clinical wisdom & organic custody
            </motion.p>
            <div className="mt-20 flex items-center gap-2 text-muted text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Secured with AES-250 & Biometrics
            </div>
          </motion.div>
        )}

        {/* 2. ONBOARDING SLIDER */}
        {step === "onboarding" && (
          <motion.div
            key="onboarding-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex-1 flex flex-col justify-between"
            id="onboarding-view"
          >
            {/* Header */}
            <div className="flex justify-between items-center py-2 border-b border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider font-sans text-foreground">MediVault</span>
              </div>
              <button 
                onClick={() => setStep("pinSetup")} 
                className="text-xs font-mono text-primary tracking-wider uppercase hover:text-primary/80 transition-colors"
              >
                Skip Setup
              </button>
            </div>

            {/* Slider Body */}
            <div className="my-auto py-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col items-center text-center px-4"
                >
                  <div className={`w-24 h-24 rounded-full ${slides[activeSlide].color} flex items-center justify-center mb-8 relative border border-border shadow-sm`}>
                    {React.createElement(slides[activeSlide].icon, {
                      className: `w-10 h-10 ${slides[activeSlide].iconColor}`,
                    })}
                  </div>
                  <h2 className="text-3xl font-light tracking-tight text-foreground mb-4 max-w-md font-serif">
                    {slides[activeSlide].title}
                  </h2>
                  <p className="text-muted text-sm leading-relaxed max-w-sm">
                    {slides[activeSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer controls */}
            <div className="flex flex-col gap-6 max-w-md mx-auto w-full">
              <div className="flex justify-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === idx ? "w-6 bg-primary" : "w-1.5 bg-border"}`}
                  />
                ))}
              </div>
              <button
                onClick={handleNextSlide}
                className="w-full h-12 rounded-full bg-primary text-background font-medium flex items-center justify-center gap-2 hover:opacity-95 shadow-sm transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* 3. SECURE PIN SETUP */}
        {(step === "pinSetup" || step === "pinVerify") && (
          <motion.div
            key="pin-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full"
            id="pin-view"
          >
            <div className="text-center mt-6">
              <div className="inline-flex w-12 h-12 rounded-full bg-secondary border border-border items-center justify-center mb-4">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-light text-foreground font-serif">
                {step === "pinSetup" ? "Create Secure PIN" : "Verify Your Security PIN"}
              </h2>
              <p className="text-muted text-xs mt-1.5 px-4">
                This locks your medical dossier locally. Ensure you store this safely.
              </p>
              {pinError && <p className="text-red-600 text-xs mt-2 font-mono">{pinError}</p>}
            </div>

            <div className="my-8 flex justify-center gap-3">
              {Array.from({ length: 6 }).map((_, idx) => {
                const currentVal = step === "pinSetup" ? pin : confirmPin;
                const filled = currentVal.length > idx;
                return (
                  <div
                    key={idx}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg font-medium transition-all ${
                      filled ? "bg-primary border-primary text-background shadow-sm" : "border-border bg-white text-muted"
                    }`}
                  >
                    {filled ? "•" : ""}
                  </div>
                );
              })}
            </div>

            {/* Custom Numpad */}
            <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto w-full mb-6">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "←"].map((keyChar, idx) => {
                const isSpecial = keyChar === "C" || keyChar === "←";
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (keyChar === "C") {
                        if (step === "pinSetup") setPin("");
                        else setConfirmPin("");
                      } else if (keyChar === "←") {
                        handleBackspace();
                      } else {
                        handlePinNum(keyChar);
                      }
                    }}
                    className={`h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      isSpecial 
                        ? "bg-secondary/40 text-muted hover:bg-secondary" 
                        : "bg-white text-foreground border border-border hover:bg-secondary hover:border-border active:scale-95"
                    }`}
                  >
                    {keyChar}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 4. BIOMETRIC MOCK INTEGRATION */}
        {step === "biometric" && (
          <motion.div
            key="biometric-screen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full text-center"
            id="biometrics-view"
          >
            <div className="my-auto flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-secondary border border-border flex items-center justify-center mb-8 relative">
                <Fingerprint className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-light tracking-tight text-foreground font-serif">Enable Secure Access</h2>
              <p className="text-muted text-sm mt-3 px-8 leading-relaxed">
                Unlock your prescriptions, clinical data, and organic insights instantaneously with a biometric signature.
              </p>
              
              <div className="flex gap-3 mt-10 w-full px-6">
                <button
                  onClick={() => setStep("role")}
                  className="flex-1 h-11 rounded-full bg-white border border-border text-xs text-foreground uppercase tracking-wider hover:bg-secondary transition-colors"
                >
                  Skip
                </button>
                <button
                  onClick={handleBiometricSimulate}
                  className="flex-1 h-11 rounded-full bg-primary text-background font-medium text-xs uppercase tracking-wider hover:opacity-95 flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Authorize</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* 5. ROLE SELECTION SCREEN */}
        {step === "role" && (
          <motion.div
            key="role-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full"
            id="role-view"
          >
            <div className="text-center mt-6">
              <h2 className="text-3xl font-light text-foreground font-serif">Who are you?</h2>
              <p className="text-muted text-xs mt-1.5">
                We configure the MediVault parameters to serve your direct intention.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 my-auto">
              {/* Patient Block */}
              <button
                onClick={() => setSelectedRole("Patient")}
                className={`p-6 rounded-2xl border text-left transition-all ${
                  selectedRole === "Patient"
                    ? "bg-secondary border-primary/40 shadow-sm"
                    : "bg-white border-border hover:bg-secondary hover:border-border"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedRole === "Patient" ? "bg-primary text-background" : "bg-secondary text-primary"}`}>
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-md text-foreground font-serif">I am a Patient</h3>
                    <p className="text-muted text-xs mt-1 leading-relaxed">
                      Store recipes, understand active ingredients, map analytics, and initiate AI conversations.
                    </p>
                  </div>
                </div>
              </button>

              {/* Doctor Block */}
              <button
                onClick={() => setSelectedRole("Doctor")}
                className={`p-6 rounded-2xl border text-left transition-all ${
                  selectedRole === "Doctor"
                    ? "bg-secondary border-primary/40 shadow-sm"
                    : "bg-white border-border hover:bg-secondary hover:border-border"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedRole === "Doctor" ? "bg-primary text-background" : "bg-secondary text-primary"}`}>
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-md text-foreground font-serif">I am a Practitioner</h3>
                    <p className="text-muted text-xs mt-1 leading-relaxed">
                      Consult diagnostic rosters, analyze extracted summaries, write recommendations, and manage queues.
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <button
              onClick={() => {
                if (selectedRole) {
                  setStep("profileSetup");
                }
              }}
              disabled={!selectedRole}
              className={`w-full h-12 rounded-full font-medium flex items-center justify-center gap-2 shadow-sm transition-all uppercase text-xs tracking-wider ${
                selectedRole 
                  ? "bg-primary text-background hover:opacity-95 cursor-pointer" 
                  : "bg-secondary text-muted cursor-not-allowed border border-border"
              }`}
            >
              <span>Continue</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* 6. PROFILE SETUP SCREEN */}
        {step === "profileSetup" && (
          <motion.div
            key="profile-setup"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col justify-between max-w-sm mx-auto w-full"
            id="profile-setup-view"
          >
            <div className="text-center mt-4">
              <h2 className="text-2xl font-light text-foreground font-serif">Personalize Your Hub</h2>
              <p className="text-muted text-xs mt-1">
                Refine these identity parameters to tailor the interface.
              </p>
            </div>

            <div className="flex-1 flex flex-col gap-4 mt-6">
              <div>
                <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder={selectedRole === "Doctor" ? "e.g. Dr. Jennifer Rachel" : "e.g. Rachel Green"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-sm transition-all focus:ring-1 focus:ring-primary/20 text-foreground text-placeholder-muted"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-2">Phone Number</label>
                <input
                   type="tel"
                   placeholder="+1 (555) 321-4560"
                   value={phone}
                   onChange={(e) => setPhone(e.target.value)}
                   className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-sm transition-all focus:ring-1 focus:ring-primary/20 text-foreground text-placeholder-muted"
                />
              </div>

              {selectedRole === "Patient" ? (
                <div>
                  <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-2">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e: any) => setBloodGroup(e.target.value)}
                    className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-sm transition-all text-foreground"
                  >
                    {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <>
                  <div>
                    <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-2">Speciality</label>
                    <input
                      type="text"
                      placeholder="Cardiology / Pediatrics"
                      value={speciality}
                      onChange={(e) => setSpeciality(e.target.value)}
                      className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-sm text-foreground text-placeholder-muted"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-muted uppercase tracking-widest block mb-2">Medical License Number</label>
                    <input
                      type="text"
                      placeholder="LIC-990-21-AI"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      className="w-full h-11 bg-white border border-border focus:border-primary outline-none rounded-xl px-4 text-sm text-foreground text-placeholder-muted"
                    />
                  </div>
                </>
              )}
            </div>

            <button
              onClick={handleCreateProfile}
              disabled={!name.trim()}
              className={`w-full h-12 rounded-full font-semibold flex items-center justify-center gap-2 mt-6 uppercase text-xs tracking-wider transition-all shadow-sm ${
                name.trim()
                  ? "bg-primary text-background hover:opacity-95"
                  : "bg-secondary text-muted cursor-not-allowed border border-border"
              }`}
            >
              <span>Build My Vault</span>
              <Check className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
