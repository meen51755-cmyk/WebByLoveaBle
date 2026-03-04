import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";
import KPICounter from "./KPICounter";
import { Wallet, QrCode, Zap, Trophy, Gift, BarChart3 } from "lucide-react";

const features = [
  { icon: Wallet, title: "Digital Wallet", description: "Seamless cashless payments across all tourism touchpoints with real-time analytics." },
  { icon: QrCode, title: "QR Payment", description: "Universal QR code payment system compatible with Thai banking infrastructure." },
  { icon: Zap, title: "Flash Sale Engine", description: "Dynamic pricing and real-time flash deals to redistribute tourist flow." },
  { icon: Trophy, title: "Loyalty & Gamification", description: "Points, badges, and rewards to increase engagement and repeat visits." },
  { icon: Gift, title: "Personalized Deals", description: "AI-driven offers based on tourist preferences, behavior, and spending patterns." },
  { icon: BarChart3, title: "Conversion Analytics", description: "End-to-end funnel tracking from discovery to purchase with attribution modeling." },
];

const kpis = [
  { value: 5, suffix: "%", prefix: "+", label: "Spending Increase" },
  { value: 8, suffix: "%", prefix: "+", label: "Occupancy Growth" },
  { value: 15, suffix: "%", prefix: "-", label: "Peak Congestion" },
];

const RevenueEngine = () => (
  <section id="revenue" className="section-padding bg-muted/50">
    <div className="section-container">
      <SectionHeading
        badge="Revenue"
        title="Revenue Optimization Engine"
        subtitle="Turn every tourist interaction into measurable economic value"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {features.map((f, i) => (
          <FeatureCard key={f.title} {...f} index={i} />
        ))}
      </div>

      {/* KPI Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card-elevated p-8 md:p-12"
      >
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {kpis.map((kpi) => (
            <KPICounter
              key={kpi.label}
              {...kpi}
              className="[&>div:first-child]:text-4xl [&>div:first-child]:md:text-5xl [&>div:first-child]:gradient-text"
            />
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default RevenueEngine;
