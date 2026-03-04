import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import KPICounter from "./KPICounter";
import { Activity, Clock, Banknote, Users, TrendingUp } from "lucide-react";

const metrics = [
  { icon: Users, value: 14832, label: "Active Tourists Today", prefix: "", suffix: "" },
  { icon: Activity, value: 78, label: "Avg. Occupancy Rate", suffix: "%" },
  { icon: Banknote, value: 2450, label: "Avg. Spend / Tourist (฿)", prefix: "฿" },
  { icon: Clock, value: 3.2, label: "Avg. Length of Stay (days)", suffix: " days" },
];

const DashboardPreview = () => (
  <section id="dashboard" className="section-dark section-padding relative overflow-hidden">
    {/* Decorative grid */}
    <div className="absolute inset-0 opacity-5">
      <div className="absolute inset-0" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />
    </div>

    <div className="section-container relative z-10">
      <SectionHeading
        badge="Live Intelligence"
        title="Real-Time Tourism Dashboard"
        subtitle="Monitor, predict, and optimize tourism across the entire province"
        light
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6"
          >
            <m.icon className="w-5 h-5 text-white/40 mb-3" />
            <KPICounter
              value={m.value}
              suffix={m.suffix}
              prefix={m.prefix}
              label={m.label}
              className="text-white [&>div:first-child]:text-white [&>div:last-child]:text-white/50"
            />
          </motion.div>
        ))}
      </div>

      {/* Mock Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Crowd Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/80">Crowd Density Heatmap</h3>
            <span className="text-xs text-white/40">Real-time</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 aspect-[2/1]">
            {Array.from({ length: 24 }).map((_, i) => {
              const intensity = [0.2, 0.4, 0.7, 0.9, 0.5, 0.3, 0.8, 0.6, 0.4, 0.7, 0.9, 0.5, 0.3, 0.6, 0.8, 0.4, 0.2, 0.7, 0.5, 0.9, 0.3, 0.6, 0.4, 0.8][i];
              return (
                <div
                  key={i}
                  className="rounded-lg transition-colors"
                  style={{
                    backgroundColor: `hsl(155 76% 24% / ${intensity})`,
                  }}
                />
              );
            })}
          </div>
        </motion.div>

        {/* Demand Forecast */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/80">Demand Forecast (7 days)</h3>
            <TrendingUp className="w-4 h-4 text-white/40" />
          </div>
          <div className="flex items-end gap-2 h-40">
            {[65, 72, 58, 85, 92, 78, 88].map((v, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${v}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex-1 rounded-t-lg relative group"
                style={{ background: `linear-gradient(to top, hsl(155 76% 24% / 0.6), hsl(155 76% 24% / ${0.3 + v / 200}))` }}
              >
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-white/50 opacity-0 group-hover:opacity-100 transition-opacity">
                  {v}%
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-3 text-[10px] text-white/30">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default DashboardPreview;
