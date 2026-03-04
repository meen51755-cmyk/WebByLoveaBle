import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import CrowdBadge from "./CrowdBadge";
import { MapPin, Camera, Navigation, Clock, Zap } from "lucide-react";

const itinerary = [
  { time: "08:00", place: "White Temple (Wat Rong Khun)", crowd: "low" as const, tag: "Photo Spot", duration: "90 min" },
  { time: "10:00", place: "Blue Temple (Wat Rong Suea Ten)", crowd: "low" as const, tag: "Cultural", duration: "60 min" },
  { time: "12:00", place: "Chiang Rai Night Bazaar", crowd: "medium" as const, tag: "Food & Shopping", duration: "90 min" },
  { time: "14:30", place: "Singha Park", crowd: "low" as const, tag: "Nature", duration: "120 min" },
  { time: "17:00", place: "Golden Clock Tower", crowd: "high" as const, tag: "Photo Spot", duration: "30 min" },
];

const SmartExperience = () => (
  <section id="experience" className="section-padding">
    <div className="section-container">
      <SectionHeading
        badge="Smart Experience"
        title="AI-Powered Itinerary & Live Map"
        subtitle="Personalized routes optimized for crowd avoidance and maximum experience"
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left — Itinerary */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card-elevated p-6 md:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Smart Itinerary</h3>
            <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors">
              <Zap className="w-3 h-3" /> Optimize Route
            </button>
          </div>

          <div className="space-y-0">
            {itinerary.map((item, i) => (
              <motion.div
                key={item.place}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 relative"
              >
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary border-2 border-primary-foreground ring-2 ring-primary/20 z-10" />
                  {i < itinerary.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
                </div>

                <div className="pb-6 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-muted-foreground">{item.time}</span>
                    <CrowdBadge level={item.crowd} />
                  </div>
                  <p className="text-sm font-medium mb-1">{item.place}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Camera className="w-3 h-3" />{item.tag}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{item.duration}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — Map Mock */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card-elevated p-1 relative overflow-hidden min-h-[400px]"
        >
          {/* Map background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-muted to-accent/5 rounded-3xl">
            {/* Decorative map grid */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }} />

            {/* Map pins */}
            {[
              { top: "20%", left: "30%", level: "low" as const, label: "Blue Temple" },
              { top: "35%", left: "55%", level: "medium" as const, label: "Night Bazaar" },
              { top: "15%", left: "70%", level: "low" as const, label: "Singha Park" },
              { top: "60%", left: "40%", level: "high" as const, label: "Clock Tower" },
              { top: "45%", left: "25%", level: "low" as const, label: "White Temple" },
            ].map((pin, i) => (
              <motion.div
                key={pin.label}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                className="absolute flex flex-col items-center"
                style={{ top: pin.top, left: pin.left }}
              >
                <div className={`px-2 py-1 rounded-lg text-[10px] font-semibold mb-1 ${pin.level === "low" ? "status-low" : pin.level === "medium" ? "status-medium" : "status-high"}`}>
                  {pin.label}
                </div>
                <MapPin className={`w-5 h-5 ${pin.level === "low" ? "text-status-low" : pin.level === "medium" ? "text-status-medium" : "text-status-high"}`} />
              </motion.div>
            ))}

            {/* Suggested area */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-6 right-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg max-w-[200px]"
            >
              <div className="flex items-center gap-2 mb-2">
                <Navigation className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold">Suggested Area</span>
              </div>
              <p className="text-[11px] text-muted-foreground">Mae Fah Luang area is less crowded. ETA: 25 min</p>
              <div className="mt-2">
                <CrowdBadge level="low" label="Low Traffic" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default SmartExperience;
