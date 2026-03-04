import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const phases = [
  { phase: "Phase 1", title: "MVP Smart App", desc: "Core tourist app with basic itinerary and crowd monitoring", status: "complete" },
  { phase: "Phase 2", title: "Data Integration", desc: "Connect hotels, transport, and payment data into unified lake", status: "active" },
  { phase: "Phase 3", title: "AI Deployment", desc: "Launch predictive models for demand, pricing, and routing", status: "upcoming" },
  { phase: "Phase 4", title: "Province-Wide Optimization", desc: "Full-scale rollout with government dashboards and real-time ops", status: "upcoming" },
];

const Roadmap = () => (
  <section className="section-padding">
    <div className="section-container">
      <SectionHeading
        badge="Roadmap"
        title="Implementation Roadmap"
        subtitle="A phased approach to province-wide tourism intelligence"
      />

      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

        <div className="space-y-12">
          {phases.map((p, i) => (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex items-start gap-6 md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              {/* Dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  p.status === "complete" ? "bg-primary border-primary" :
                  p.status === "active" ? "bg-secondary border-secondary animate-pulse" :
                  "bg-muted border-border"
                }`} />
              </div>

              {/* Content */}
              <div className="ml-12 md:ml-0 md:w-[calc(50%-3rem)]">
                <div className="card-elevated p-6">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${
                    p.status === "complete" ? "text-primary" :
                    p.status === "active" ? "text-secondary" :
                    "text-muted-foreground"
                  }`}>{p.phase}</span>
                  <h3 className="font-semibold mt-1 mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                  {p.status === "complete" && (
                    <span className="inline-block mt-3 text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">Completed</span>
                  )}
                  {p.status === "active" && (
                    <span className="inline-block mt-3 text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full">In Progress</span>
                  )}
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-[calc(50%-3rem)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Roadmap;
