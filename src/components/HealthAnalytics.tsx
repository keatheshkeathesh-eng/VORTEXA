import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Activity, Heart, ArrowUpRight, Plus, Check, Info } from "lucide-react";
import { HealthMetric } from "../types";

const INITIAL_METRICS: HealthMetric[] = [
  { id: "m1", date: "Mon", bloodPressureSys: 122, bloodPressureDia: 81, bloodSugar: 98, weight: 74, bmi: 23.3, pulseRate: 72, hemoglobin: 14.2, cholesterol: 185, vitaminD: 24, vitaminB12: 380 },
  { id: "m2", date: "Tue", bloodPressureSys: 119, bloodPressureDia: 78, bloodSugar: 104, weight: 74, bmi: 23.3, pulseRate: 74, hemoglobin: 14.1, cholesterol: 187, vitaminD: 24, vitaminB12: 380 },
  { id: "m3", date: "Wed", bloodPressureSys: 125, bloodPressureDia: 82, bloodSugar: 112, weight: 73.8, bmi: 23.2, pulseRate: 78, hemoglobin: 14.2, cholesterol: 180, vitaminD: 24, vitaminB12: 385 },
  { id: "m4", date: "Thu", bloodPressureSys: 128, bloodPressureDia: 84, bloodSugar: 95, weight: 74, bmi: 23.3, pulseRate: 71, hemoglobin: 14.4, cholesterol: 182, vitaminD: 26, vitaminB12: 395 },
  { id: "m5", date: "Fri", bloodPressureSys: 120, bloodPressureDia: 79, bloodSugar: 90, weight: 73.6, bmi: 23.2, pulseRate: 69, hemoglobin: 14.5, cholesterol: 178, vitaminD: 26, vitaminB12: 400 },
  { id: "m6", date: "Sat", bloodPressureSys: 118, bloodPressureDia: 77, bloodSugar: 102, weight: 73.5, bmi: 23.1, pulseRate: 70, hemoglobin: 14.5, cholesterol: 175, vitaminD: 28, vitaminB12: 410 },
  { id: "m7", date: "Sun", bloodPressureSys: 121, bloodPressureDia: 80, bloodSugar: 96, weight: 73.5, bmi: 23.1, pulseRate: 72, hemoglobin: 14.6, cholesterol: 174, vitaminD: 28, vitaminB12: 415 }
];

export default function HealthAnalytics() {
  const [metrics, setMetrics] = useState<HealthMetric[]>(INITIAL_METRICS);
  const [activeTab, setActiveTab] = useState<"Weekly" | "Monthly" | "Yearly">("Weekly");
  const [selectedParam, setSelectedParam] = useState<"bloodPressureSys" | "bloodSugar" | "weight" | "pulseRate" | "vitaminD">("bloodPressureSys");

  // New Parameter States
  const [addMode, setAddMode] = useState(false);
  const [bpSys, setBpSys] = useState(120);
  const [bpDia, setBpDia] = useState(80);
  const [sugar, setSugar] = useState(95);
  const [inputWeight, setInputWeight] = useState(74);
  const [pulse, setPulse] = useState(72);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);

  const handleAddMetric = () => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const currentDay = days[metrics.length % days.length] + " (New)";

    const newMetric: HealthMetric = {
      id: "metric_" + Date.now().toString(),
      date: currentDay,
      bloodPressureSys: bpSys,
      bloodPressureDia: bpDia,
      bloodSugar: sugar,
      weight: inputWeight,
      bmi: Number((inputWeight / 1.78 / 1.78).toFixed(1)),
      pulseRate: pulse,
      hemoglobin: 14.5,
      cholesterol: 180,
      vitaminD: 28,
      vitaminB12: 410
    };

    setMetrics(prev => [...(prev || []), newMetric]);
    setIsAddedSuccess(true);
    setTimeout(() => {
      setIsAddedSuccess(false);
      setAddMode(false);
    }, 1500);
  };

  const currentVal = metrics[metrics.length - 1];

  const getBadgeClass = (param: string) => {
    if (param === "bloodPressureSys") {
      const sys = currentVal.bloodPressureSys;
      if (sys < 120) return "bg-primary/10 text-primary border-primary/20";
      if (sys < 130) return "bg-amber-100/55 text-amber-800 border-amber-200";
      return "bg-rose-100/50 text-rose-800 border-rose-200";
    }
    if (param === "bloodSugar") {
      const glu = currentVal.bloodSugar;
      if (glu < 100) return "bg-primary/10 text-primary border-primary/20";
      if (glu < 125) return "bg-amber-100/55 text-amber-800 border-amber-200";
      return "bg-rose-100/50 text-rose-800 border-rose-200";
    }
    return "bg-primary/10 text-primary border-primary/20";
  };

  const getClinicalStatusRange = (param: string) => {
    if (param === "bloodPressureSys") return { label: "Optimal: <120 / 80 mmHg", val: `${currentVal.bloodPressureSys}/${currentVal.bloodPressureDia} mmHg` };
    if (param === "bloodSugar") return { label: "Normal Fasting: 70-100 mg/dL", val: `${currentVal.bloodSugar} mg/dL` };
    if (param === "weight") return { label: "Perfect BMI: 18.5 - 24.9", val: `${currentVal.weight} kg` };
    if (param === "pulseRate") return { label: "Normal Resting: 60-100 bpm", val: `${currentVal.pulseRate} bpm` };
    return { label: "Insufficent: <30 ng/mL", val: `${currentVal.vitaminD} ng/mL` };
  };

  const rangeInfo = getClinicalStatusRange(selectedParam);

  return (
    <div className="flex flex-col gap-6" id="health-analytics-section">
      
      {/* Upper Cards summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Blood Pressure", val: `${currentVal.bloodPressureSys}/${currentVal.bloodPressureDia}`, unit: "mmHg", icon: Activity, key: "bloodPressureSys" },
          { label: "Glucose screening", val: currentVal.bloodSugar, unit: "mg/dL", icon: Heart, key: "bloodSugar" },
          { label: "Body Mass (BMI)", val: currentVal.bmi, unit: "index", icon: ArrowUpRight, key: "weight" },
          { label: "Pulse / Heart Rate", val: currentVal.pulseRate, unit: "bpm", icon: Activity, key: "pulseRate" }
        ].map(item => (
          <button
            key={item.key}
            onClick={() => setSelectedParam(item.key as any)}
            className={`p-5 rounded-2xl border text-left transition-all cursor-pointer shadow-xs ${
              selectedParam === item.key 
                ? "bg-white border-primary shadow-sm ring-1 ring-primary/10" 
                : "bg-white border-border hover:border-primary/40 hover:bg-secondary/40"
            }`}
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-mono text-muted uppercase tracking-wider font-semibold">{item.label}</span>
              <item.icon className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-light font-sans text-foreground">{item.val}</span>
              <span className="text-[10px] font-mono text-muted uppercase tracking-wider font-semibold">{item.unit}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
        {/* Graph Header panel */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-xl font-light text-foreground font-serif uppercase animate-duration-1000">Biometric Chronology</h4>
              <span className={`px-2.5 py-0.5 border text-[9px] font-mono uppercase tracking-wider font-bold rounded-full ${getBadgeClass(selectedParam)}`}>
                {rangeInfo.label}
              </span>
            </div>
            <p className="text-muted text-xs mt-1.5 leading-relaxed font-sans">Verify continuous laboratory checkups and metabolic timelines.</p>
          </div>

          <div className="flex gap-1.5 bg-secondary p-1 rounded-xl border border-border/60">
            {["Weekly", "Monthly", "Yearly"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`h-8 px-4 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab ? "bg-white text-primary shadow-xs" : "text-muted hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Area Chart using Recharts */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={metrics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4A6741" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#4A6741" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAEAE6" />
              <XAxis dataKey="date" stroke="#8A8A86" fontSize={10} tickLine={false} />
              <YAxis stroke="#8A8A86" fontSize={10} tickLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
              <Tooltip
                contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #D6D6D0", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
                labelStyle={{ color: "#8A8A86", fontSize: "10px", fontFamily: "monospace", textTransform: "uppercase" }}
                itemStyle={{ color: "#4A6741", fontSize: "11px", fontWeight: "600" }}
              />
              <Area
                type="monotone"
                dataKey={selectedParam}
                stroke="#4A6741"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Diagnostic logs manual inputs drawer */}
        <div className="border-t border-border/60 mt-6 pt-5 flex justify-between items-center">
          <button
            onClick={() => setAddMode(prev => !prev)}
            className="h-10 px-5 bg-secondary hover:bg-neutral-100 text-foreground rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-border cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4 text-primary" />
            <span>Log custom metric</span>
          </button>

          <span className="text-[10px] font-mono text-muted uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-primary" />
            Synced: Sunday (8:00 AM)
          </span>
        </div>

        <AnimatePresence>
          {addMode && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-5 p-5 bg-secondary/60 rounded-2xl border border-border/80 overflow-hidden text-left"
            >
              <h5 className="font-semibold text-[10px] font-mono text-muted uppercase tracking-widest mb-4">log daily metabolic score</h5>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase font-semibold">SYS Pressure</label>
                  <input
                    type="number"
                    value={bpSys}
                    onChange={(e) => setBpSys(Number(e.target.value))}
                    className="w-full h-10 bg-white border border-border rounded-xl px-3 text-xs text-foreground outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase font-semibold">DIA Pressure</label>
                  <input
                    type="number"
                    value={bpDia}
                    onChange={(e) => setBpDia(Number(e.target.value))}
                    className="w-full h-10 bg-white border border-border rounded-xl px-3 text-xs text-foreground outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase font-semibold">Glucose (mg/dL)</label>
                  <input
                    type="number"
                    value={sugar}
                    onChange={(e) => setSugar(Number(e.target.value))}
                    className="w-full h-10 bg-white border border-border rounded-xl px-3 text-xs text-foreground outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-muted block mb-1.5 uppercase font-semibold">Weight (kg)</label>
                  <input
                    type="number"
                    value={inputWeight}
                    onChange={(e) => setInputWeight(Number(e.target.value))}
                    className="w-full h-10 bg-white border border-border rounded-xl px-3 text-xs text-foreground outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end mt-5">
                <button
                  type="button"
                  onClick={() => setAddMode(false)}
                  className="h-9 px-4 bg-white hover:bg-neutral-50 text-muted border border-border rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddMetric}
                  className="h-9 px-5 bg-primary text-background rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {isAddedSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Committed!</span>
                    </>
                  ) : (
                    <span>Commit Parameter</span>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
