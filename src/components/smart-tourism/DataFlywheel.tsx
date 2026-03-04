import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const steps = [
  { label: "Tourist Usage", angle: 0 },
  { label: "Data Collection", angle: 60 },
  { label: "AI Analysis", angle: 120 },
  { label: "Business Optimization", angle: 180 },
  { label: "Improved Experience", angle: 240 },
  { label: "Increased Engagement", angle: 300 },
];

const DataFlywheel = () => (
  <section className="section-padding">
    <div className="section-container">
      <SectionHeading
        badge="Data Flywheel"
        title="Self-Improving Tourism Intelligence Loop"
        subtitle="A virtuous cycle where every interaction makes the system smarter"
      />

      <div className="flex justify-center">
        <div className="relative w-80 h-80 md:w-[420px] md:h-[420px]">
          {/* Spinning ring */}
          <div className="absolute inset-4 md:inset-8 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" />
          <div className="absolute inset-12 md:inset-20 rounded-full bg-primary/5 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs font-semibold text-primary uppercase tracking-wider">AI</div>
              <div className="text-xs text-muted-foreground">Engine</div>
            </div>
          </div>

          {/* Nodes */}
          {steps.map((step, i) => {
            const radius = 140;
            const mdRadius = 180;
            const rad = (step.angle - 90) * (Math.PI / 180);
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="absolute w-24 md:w-28 text-center"
                style={{
                  left: `calc(50% + ${Math.cos(rad) * radius}px - 48px)`,
                  top: `calc(50% + ${Math.sin(rad) * radius}px - 20px)`,
                }}
              >
                <div className="bg-card border rounded-2xl px-3 py-2.5 shadow-sm text-[11px] md:text-xs font-medium">
                  {step.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default DataFlywheel;
