import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Upload, Camera, FileText, CheckCircle2, ChevronRight, AlertTriangle, ListFilter,
  ShieldCheck, Info, Plus, Folder, Calendar, MapPin, Eye, Star, Heart, CheckSquare, RefreshCw 
} from "lucide-react";
import { Prescription, AIAnalysis, Medicine } from "../types";

interface OCRAnalyzerProps {
  onPrescriptionAdded: (p: Prescription) => void;
  onMedicineAdded: (m: Medicine) => void;
}

const SAMPLE_DOCS = [
  {
    name: "Dr. Alexander Thorne Blood Report",
    type: "Blood Report",
    desc: "Metropolitan Lab test showing Iron parameters & vitamin D markers.",
    mockFile: "blood_test_image"
  },
  {
    name: "Bellevue Cardiovascular Care Prescription",
    type: "Prescription",
    desc: "Cardiology prescription containing high pressure medication instructions.",
    mockFile: "cardio_prescription_image"
  }
];

export default function OCRAnalyzer({ onPrescriptionAdded, onMedicineAdded }: OCRAnalyzerProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileType, setSelectedFileType] = useState<any>("Prescription");
  const [fileName, setFileName] = useState<string>("");
  const [customDesc, setCustomDesc] = useState<string>("");
  const [cameraMode, setCameraMode] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<Prescription | null>(null);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      autoDetectFileType(file.name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      autoDetectFileType(file.name);
    }
  };

  const autoDetectFileType = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("blood") || lower.includes("report") || lower.includes("cbc")) {
      setSelectedFileType("Blood Report");
    } else if (lower.includes("xray") || lower.includes("x-ray")) {
      setSelectedFileType("X-Ray");
    } else if (lower.includes("mri") || lower.includes("brain")) {
      setSelectedFileType("MRI");
    } else if (lower.includes("bill") || lower.includes("invoice")) {
      setSelectedFileType("Clinic Bill");
    } else if (lower.includes("claim") || lower.includes("insurance")) {
      setSelectedFileType("Insurance Claim");
    } else {
      setSelectedFileType("Prescription");
    }
  };

  const startCamera = async () => {
    setCameraMode(true);
    setCapturedImage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn("Camera hardware access denied. Simulating medical document shutter capture...");
    }
  };

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth || 640;
        canvasRef.current.height = videoRef.current.videoHeight || 480;
        context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
        const dataUrl = canvasRef.current.toDataURL("image/png");
        setCapturedImage(dataUrl);
        setFileName("Camera_Capture_" + Date.now().toString().slice(-5) + ".png");
        stopCamera();
      }
    } else {
      setCapturedImage("data:image/svg+xml;utf8,<svg ...>");
      setFileName("Simulated_Scan_" + Date.now().toString().slice(-4) + ".png");
      setCameraMode(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setCameraMode(false);
  };

  const runExtraction = async (imageData: string | null = null, desc: string = "", customType: any = null) => {
    setIsLoading(true);
    setSuccessMsg("");
    setAnalysisResult(null);

    const msgs = [
      "Booting MediVault OCR engines...",
      "Extracting physicians & credentials...",
      "Analyzing active medicinal ingredients...",
      "Querying clinical interaction profiles...",
      "Compiling digital sanctuary parameters...",
    ];

    let msgIdx = 0;
    setLoadingMsg(msgs[0]);
    const timer = setInterval(() => {
      msgIdx = (msgIdx + 1) % msgs.length;
      setLoadingMsg(msgs[msgIdx]);
    }, 1500);

    try {
      const res = await fetch("/api/analyze-prescription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageData: imageData || capturedImage,
          fileDescription: desc || customDesc,
          fileType: customType || selectedFileType
        })
      });

      const data = await res.json();
      clearInterval(timer);

      const finalPrescription: Prescription = {
        id: "p_" + Math.random().toString(36).substr(2, 9),
        doctorName: data.doctorName || "Dr. Rachel Green",
        hospitalName: data.hospitalName || "City General Health Centre",
        hospitalAddress: data.hospitalAddress || "450 Medical Heights, East Corridor",
        date: data.date || new Date().toISOString().split("T")[0],
        diagnosis: data.diagnosis || "General Well-being examination",
        symptoms: data.symptoms || ["General health check"],
        medicines: data.medicines || [],
        labTests: data.labTests || [],
        followUpDate: data.followUpDate,
        fileName: fileName || "med_doc_extracted.pdf",
        fileType: customType || selectedFileType,
        isFavorite: false,
        isArchived: false,
        aiAnalysis: data.aiAnalysis
      };

      setAnalysisResult(finalPrescription);
      setSuccessMsg("Document parsed successfully!");
      onPrescriptionAdded(finalPrescription);
    } catch (e) {
      console.error(e);
      clearInterval(timer);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIngestExtractedMedicines = () => {
    if (!analysisResult || !analysisResult.medicines) return;

    analysisResult.medicines.forEach((med, idx) => {
      const freq = med.frequency.toLowerCase();
      const isMorning = freq.includes("morning") || freq.includes("daily") || freq.includes("once");
      const isNight = freq.includes("night") || freq.includes("bedtime");
      const isNoon = freq.includes("noon") || freq.includes("afternoon");

      const parsedMed: Medicine = {
        id: "med_" + Math.random().toString(36).substr(2, 9) + "_" + idx,
        name: med.name,
        strength: med.dosage || "500 mg",
        morningCount: isMorning ? 1 : 0,
        afternoonCount: isNoon ? 1 : 0,
        nightCount: isNight ? 1 : 0,
        beforeFood: med.beforeFood,
        startDate: analysisResult.date,
        endDate: analysisResult.followUpDate || "2026-12-31",
        reminderToggle: true,
        stockLeft: 30,
        totalStock: 30,
        completedPercent: 0,
        missedPercent: 0,
        refillReminder: true,
        category: "Cardiology"
      };
      
      onMedicineAdded(parsedMed);
    });

    setSuccessMsg("Medicines successfully added to your Daily Pill Reminders!");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <div className="bg-white rounded-3xl border border-border p-6 sm:p-8 flex flex-col gap-6 shadow-sm" id="uploader-ocr-panel">
      
      {/* Dynamic Notifications Alerts banner */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-secondary border border-primary/20 rounded-2xl flex items-center gap-3 text-primary text-sm shadow-sm"
          >
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-primary" />
            <span className="font-medium font-sans">{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* LEFT COLUMN: UPLOAD TRIGGERS/CONTROLS */}
        <div className="flex-1 flex flex-col gap-5">
          <div>
            <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold">Smart Analysis hub</span>
            <h3 className="text-2xl font-light text-foreground font-serif mt-0.5 lowercase">secure <span className="font-semibold text-primary">documents custody</span></h3>
            <p className="text-muted text-xs mt-1.5 leading-relaxed">Let our secure model map and analyze medical prescriptions, compound parameters, and active therapeutic risks automatically.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">File Categories</label>
              <select
                value={selectedFileType}
                onChange={(e) => setSelectedFileType(e.target.value)}
                className="w-full h-11 bg-white border border-border rounded-xl px-3.5 text-xs text-foreground outline-none focus:border-primary font-sans"
              >
                {[
                  "Prescription", "Blood Report", "X-Ray", "MRI", 
                  "CT Scan", "Ultrasound", "ECG", "Vaccination Certificate", 
                  "Clinic Bill", "Insurance Claim"
                ].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">Quick Sandbox Templates</label>
              <div className="flex gap-2">
                {SAMPLE_DOCS.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setFileName(sample.name);
                      setSelectedFileType(sample.type);
                      setCustomDesc(sample.desc);
                      runExtraction(null, sample.desc, sample.type);
                    }}
                    className="flex-1 h-11 bg-secondary border border-border rounded-xl hover:border-primary text-[10px] font-semibold text-muted hover:text-primary transition-all truncate px-2 cursor-pointer uppercase tracking-wider"
                  >
                    {idx === 0 ? "Blood Lab" : "Prescription"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* DRAG DROP ZONE */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`h-48 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${
              dragActive ? "border-primary bg-secondary" : "border-border bg-secondary/30 hover:border-primary/45 hover:bg-secondary/65"
            } relative overflow-hidden`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden"
              accept=".pdf,image/*"
            />

            {capturedImage ? (
              <div className="absolute inset-0 bg-secondary flex flex-col items-center justify-center p-4">
                <FileText className="w-10 h-10 text-primary mb-2" />
                <span className="text-xs text-foreground font-semibold font-mono max-w-xs truncate">{fileName}</span>
                <span className="text-[10px] text-muted mt-1 font-mono uppercase tracking-wide font-bold">Tap to upload another file</span>
              </div>
            ) : (
              <div className="text-center p-6">
                <Upload className="w-10 h-10 text-muted mx-auto mb-4" />
                <h4 className="font-semibold text-xs text-foreground uppercase tracking-wide">Drag & Drop file or click to browse</h4>
                <p className="text-[10px] text-muted mt-2 leading-relaxed">Supports medical receipts, clinical prescription images, & PDFs</p>
              </div>
            )}
          </div>

          {/* SHUTTER CAMERA PANEL */}
          <div className="flex gap-2">
            <button
              onClick={startCamera}
              className="flex-1 h-11 rounded-full bg-white border border-border text-xs tracking-wider font-semibold text-foreground hover:bg-secondary flex items-center justify-center gap-2 cursor-pointer transition-colors uppercase"
            >
              <Camera className="w-4 h-4 text-primary" />
              <span>Capture live shutter</span>
            </button>
            {capturedImage && (
              <button
                onClick={() => setCapturedImage(null)}
                className="px-5 h-11 rounded-full bg-white border border-rose-200 text-xs text-rose-700 hover:bg-rose-50/50 uppercase tracking-wider font-semibold cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          {cameraMode && (
            <div className="p-4 bg-secondary border border-border rounded-2xl relative">
              <video ref={videoRef} autoPlay playsInline className="w-full rounded-xl bg-black" />
              <canvas ref={canvasRef} className="hidden" />
              <div className="flex gap-2 mt-3">
                <button
                  onClick={captureFrame}
                  className="flex-1 h-11 rounded-full bg-primary text-background font-medium text-xs uppercase cursor-pointer"
                >
                  Snap Scan Sheet
                </button>
                <button
                  onClick={stopCamera}
                  className="px-5 h-11 rounded-full bg-white border border-border text-foreground font-medium text-xs uppercase cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="text-[10px] font-mono text-muted block mb-2 uppercase tracking-wider font-semibold">Special Guidance / Notes</label>
            <textarea
              placeholder="Supply special medical records, symptoms, or private instructions for our clinical model..."
              value={customDesc}
              onChange={(e) => setCustomDesc(e.target.value)}
              className="w-full h-20 bg-white border border-border rounded-xl p-3.5 text-xs outline-none focus:border-primary text-foreground resize-none"
            />
          </div>

          <button
            onClick={() => runExtraction()}
            disabled={isLoading}
            className="w-full h-12 bg-primary text-background rounded-full font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 transition-all cursor-pointer shadow-sm"
          >
            {isLoading ? (
              <span className="flex items-center gap-2 font-mono text-[10px]">
                <span className="w-3.5 h-3.5 border-2 border-background/30 border-t-background rounded-full animate-spin"></span>
                <span>CRITICAL EXTRACTION RUNNING...</span>
              </span>
            ) : (
              <>
                <ShieldCheck className="w-4.5 h-4.5" />
                <span>Begin Smart AI Extract</span>
              </>
            )}
          </button>
        </div>

        {/* RIGHT COLUMN: REAL TIME EXTRACTION RESULT DISPLAY */}
        <div className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center bg-secondary/30 border border-border/50 rounded-2xl"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                  className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent flex items-center justify-center mb-6"
                >
                  <RefreshCw className="w-5 h-5 text-primary" />
                </motion.div>
                <h4 className="font-semibold text-xs text-foreground uppercase tracking-widest font-mono">{loadingMsg}</h4>
                <p className="text-xs text-muted mt-2 max-w-xs leading-relaxed">Replicating pharmaceutical models safely...</p>
              </motion.div>
            )}

            {!isLoading && !analysisResult && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center bg-secondary/20 border border-border/40 rounded-2xl cursor-default"
              >
                <FileText className="w-12 h-12 text-muted/65 mb-4" />
                <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">No active sheet analyzed</h4>
                <p className="text-[11px] text-muted mt-2 max-w-xs leading-relaxed">
                  Choose a file, capture prescription slips, or load templates to construct analytical maps instantly.
                </p>
              </motion.div>
            )}

            {!isLoading && analysisResult && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col gap-5 text-left"
              >
                {/* Result header cards */}
                <div className="bg-secondary p-5 rounded-2xl border border-border flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-primary text-background rounded-full text-[9px] font-semibold font-mono tracking-wider uppercase">
                          {analysisResult.fileType}
                        </span>
                        <span className="text-[10px] font-mono text-muted uppercase tracking-wider font-semibold flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {analysisResult.date}
                        </span>
                      </div>
                      <h4 className="text-xl font-medium text-foreground mt-3 font-serif lowercase">{analysisResult.doctorName}</h4>
                      <p className="text-xs text-muted flex items-center gap-1 mt-1 font-mono uppercase tracking-wide font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        {analysisResult.hospitalName}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border/60 pt-3">
                    <span className="text-[9px] font-mono text-muted uppercase tracking-widest block font-bold">Primary Clinical Diagnostic</span>
                    <p className="text-sm font-semibold text-primary mt-1">{analysisResult.diagnosis}</p>
                  </div>
                </div>

                {/* Extracted medicines list */}
                {analysisResult.medicines && analysisResult.medicines.length > 0 && (
                  <div className="bg-white border border-border rounded-2xl p-5 flex flex-col gap-4 shadow-sm">
                    <div className="flex justify-between items-center border-b border-border/40 pb-3">
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-bold">Parsed Compounds ({analysisResult.medicines.length})</span>
                      <button
                        onClick={handleIngestExtractedMedicines}
                        className="text-[10px] font-semibold text-primary flex items-center gap-1 hover:opacity-85 transition-all font-mono uppercase tracking-wider"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add into timeline</span>
                      </button>
                    </div>

                    <div className="flex flex-col gap-3">
                      {analysisResult.medicines.map((med, idx) => (
                        <div key={idx} className="p-3.5 bg-secondary/60 rounded-xl border border-border/50 flex justify-between items-center">
                          <div>
                            <h5 className="font-semibold text-xs text-foreground font-sans">{med.name}</h5>
                            <span className="text-[10px] text-muted font-mono mt-0.5 block">{med.dosage} • {med.duration}</span>
                          </div>
                          <div className="text-right">
                            <span className="px-2 py-0.5 bg-white text-muted border border-border rounded text-[9px] font-semibold font-mono">
                              {med.frequency}
                            </span>
                            <span className="text-[9px] block text-primary font-mono font-medium mt-1 uppercase">
                              {med.beforeFood ? "Empty Stomach" : "Post Meal"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI complete summary grids */}
                {analysisResult.aiAnalysis && (
                  <div className="flex flex-col gap-5">
                    {/* Warnings hazards panels */}
                    {((analysisResult.aiAnalysis.drugInteractions || []).length > 0 || 
                      (analysisResult.aiAnalysis.duplicateMedsWarnings || []).length > 0) && (
                      <div className="p-5 bg-rose-50/50 border border-rose-100 rounded-2xl flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-rose-700 text-xs font-bold font-mono uppercase tracking-wider">
                          <AlertTriangle className="w-4 h-4 text-rose-600" />
                          <span>Safety Alert Flaggings</span>
                        </div>
                        {analysisResult.aiAnalysis.drugInteractions.map((diag, idx) => (
                           <p key={idx} className="text-xs text-rose-800 leading-relaxed font-sans">
                             • {diag}
                           </p>
                        ))}
                        {analysisResult.aiAnalysis.duplicateMedsWarnings.map((dup, idx) => (
                           <p key={idx} className="text-xs text-rose-800 leading-relaxed font-sans">
                             • {dup}
                           </p>
                        ))}
                      </div>
                    )}

                    {/* AI Layman explanation card */}
                    <div className="bg-white border border-border rounded-2xl p-5 flex flex-col gap-3 shadow-sm">
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest flex items-center gap-1.5 font-bold">
                        <Info className="w-4 h-4 text-primary" />
                        <span>Layman Translation Commentary</span>
                      </span>
                      <p className="text-xs text-foreground leading-relaxed font-sans bg-secondary/40 p-3.5 rounded-xl border border-border/50">
                        {analysisResult.aiAnalysis.diagnosisExplanation}
                      </p>
                    </div>

                    {/* AI Guided Lifestyle advice tabs */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-white border border-border rounded-2xl flex flex-col gap-3 shadow-sm">
                        <span className="text-[9px] font-mono text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                          <Heart className="w-3.5 h-3.5 text-primary" />
                          <span>DASH Rules</span>
                        </span>
                        <ul className="flex flex-col gap-1.5 list-disc pl-4 text-muted font-sans text-[11px] leading-relaxed">
                          {analysisResult.aiAnalysis.foodRestrictions.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 bg-white border border-border rounded-2xl flex flex-col gap-3 shadow-sm">
                        <span className="text-[9px] font-mono text-primary uppercase tracking-widest flex items-center gap-1 font-bold">
                          <CheckSquare className="w-3.5 h-3.5 text-primary" />
                          <span>Exercise regime</span>
                        </span>
                        <ul className="flex flex-col gap-1.5 list-disc pl-4 text-muted font-sans text-[11px] leading-relaxed">
                          {analysisResult.aiAnalysis.exerciseSuggestions.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Dr Questions cards */}
                    {analysisResult.aiAnalysis.doctorQuestions && (
                      <div className="bg-white border border-border rounded-2xl p-5 flex flex-col gap-3 shadow-sm">
                        <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-bold">Consultation questions to ask</span>
                        <div className="flex flex-col gap-2">
                          {analysisResult.aiAnalysis.doctorQuestions.map((ques, idx) => (
                            <p key={idx} className="p-3 bg-secondary text-[11px] text-foreground rounded-xl leading-relaxed italic border border-border/40">
                              " {ques} "
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Federal medical warnings footer */}
                    <div className="text-[9px] text-muted font-mono text-center flex items-center justify-center gap-1.5 py-4 border-t border-border/50">
                      <Info className="w-3.5 h-3.5 text-muted flex-shrink-0" />
                      <span>This report summary is educational and does not constitute primary medical declaration.</span>
                    </div>

                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
