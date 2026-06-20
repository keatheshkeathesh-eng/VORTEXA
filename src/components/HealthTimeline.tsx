import React, { useState } from "react";
import { Search, Calendar, Heart, FileText, CheckCircle, Video, Filter, ArrowUpRight, Plus } from "lucide-react";
import { HealthTimelineEvent } from "../types";

const INITIAL_TIMELINE: HealthTimelineEvent[] = [
  { id: "e1", date: "2026-06-15", title: "Visited Dr. Rachel Green", description: "Completed Cardiology consultation checkup for chronic headache observations.", type: "visit", iconName: "video" },
  { id: "e2", date: "2026-06-15", title: "Essential Hypertension Prescription Uploaded", description: "Scanned paper prescription. Automatically flagged NSAIDs (Ibuprofen) interactions.", type: "prescription", iconName: "file" },
  { id: "e3", date: "2026-06-16", title: "Completed CBC Blood Screening", description: "Report analyzed showing mild anemia and Vitamin D reserve deficiencies.", type: "report", iconName: "report" },
  { id: "e4", date: "2026-06-16", title: "Telmisartan (40mg) Medication Ingested", description: "Daily prescription checklist verified dynamically. Completed cycle updated to 85%.", type: "medication", iconName: "med" },
  { id: "e5", date: "2026-05-10", title: "Immunization Booster Dose Certificate", description: "Influenza vaccination record filed safely under medical folders.", type: "milestone", iconName: "vaccine" }
];

export default function HealthTimeline() {
  const [timeline, setTimeline] = useState<HealthTimelineEvent[]>(INITIAL_TIMELINE);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"All" | "visit" | "prescription" | "report" | "medication">("All");

  const filteredTimeline = timeline.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "All" || event.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getEventIcon = (type: string) => {
    switch (type) {
      case "visit": return <Video className="w-4 h-4 text-primary" />;
      case "prescription": return <FileText className="w-4 h-4 text-primary" />;
      case "report": return <CheckCircle className="w-4 h-4 text-primary" />;
      case "medication": return <Heart className="w-4 h-4 text-primary" />;
      default: return <CheckCircle className="w-4 h-4 text-primary" />;
    }
  };

  const getDotColor = (type: string) => {
    switch (type) {
      case "visit": return "bg-primary/90 border-white";
      case "prescription": return "bg-primary/95 border-white";
      case "report": return "bg-primary border-white";
      case "medication": return "bg-primary/80 border-white";
      default: return "bg-primary border-white";
    }
  };

  return (
    <div className="flex flex-col gap-6" id="health-timeline-segment">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono text-muted uppercase tracking-widest block font-bold">Chronological logs ledger</span>
          <h3 className="text-2xl font-light text-foreground font-serif mt-0.5 lowercase">automatic <span className="font-semibold text-primary">medical timeline</span></h3>
          <p className="text-muted text-xs mt-1.5 leading-relaxed">A pristine, continuous history ledger of clinical visits, prescription scans, and biometrics checks.</p>
        </div>

        {/* Filter Selection Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-full pb-1">
          {[
            { label: "All Events", key: "All" },
            { label: "Visits", key: "visit" },
            { label: "Prescriptions", key: "prescription" },
            { label: "Reports", key: "report" },
            { label: "Medicines", key: "medication" }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setSelectedFilter(tab.key as any)}
              className={`h-9 px-4 rounded-full text-xs font-semibold font-sans uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                selectedFilter === tab.key 
                  ? "bg-primary text-background" 
                  : "bg-white text-muted border border-border hover:bg-secondary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Searching inputs */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 w-4 h-4 text-muted" />
        <input
          type="text"
          placeholder="Filter entire ledger history by practitioner name, diagnosis tag, active compound name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-12 bg-white border border-border outline-none rounded-xl pl-11 pr-4 text-xs text-foreground placeholder-muted focus:border-primary transition-colors"
        />
      </div>

      {/* Main Vertical Timeline Map */}
      <div className="relative pl-6 sm:pl-8 flex flex-col gap-8 py-4">
        {/* Central Vertical Connector Line */}
        <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-border/80" />

        {filteredTimeline.length === 0 ? (
          <div className="text-center py-12 text-muted text-xs">
            No historical medical logs found matching your filters.
          </div>
        ) : (
          filteredTimeline.map((evt, index) => (
            <div key={evt.id} className="relative group flex flex-col gap-1.5" id={`timeline-event-${evt.id}`}>
              {/* Timeline Bullet Anchor */}
              <div className={`absolute -left-[31px] sm:-left-[35px] top-1.5 w-5 h-5 rounded-full border-4 border-white flex items-center justify-center ${getDotColor(evt.type)} shadow-xs transition-all group-hover:scale-110`} />

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 text-left">
                <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">{evt.date}</span>
                <span className="px-2.5 py-0.5 bg-white text-muted border border-border rounded-full text-[9px] font-bold font-mono uppercase tracking-widest sm:order-last">
                  {evt.type}
                </span>
              </div>

              <div className="bg-white hover:bg-secondary/20 border border-border hover:border-primary/40 rounded-2xl p-5 flex gap-4 transition-all shadow-xs text-left">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 border border-border">
                  {getEventIcon(evt.type)}
                </div>

                <div>
                  <h4 className="font-serif text-base font-normal text-foreground lowercase">{evt.title}</h4>
                  <p className="text-muted text-xs mt-1.5 leading-relaxed">{evt.description}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
