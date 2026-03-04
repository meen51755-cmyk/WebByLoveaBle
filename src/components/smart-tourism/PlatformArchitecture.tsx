import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Smartphone, Wallet, Route, Database, Cloud, Radio, Brain, BarChart3, Users2, TrendingUp } from "lucide-react";

const layers = [
  {
    title: "Experience Layer",
    color: "bg-primary/10 border-primary/20",
    iconColor: "text-primary",
    items: [
      { icon: Smartphone, label: "Smart Travel App" },
      { icon: Route, label: "AI Itinerary" },
      { icon: Wallet, label: "Digital Wallet" },
    ],
  },
  {
    title: "Data Infrastructure",
    color: "bg-accent/10 border-accent/20",
    iconColor: "text-accent",
    items: [
      { icon: Cloud, label: "API Gateway" },
      { icon: Database, label: "Data Lake" },
      { icon: Radio, label: "Streaming Engine" },
    ],
  },
  {
    title: "Intelligence Layer",
    color: "bg-secondary/10 border-secondary/20",
    iconColor: "text-secondary",
    items: [
      { icon: Brain, label: "AI Engine" },
      { icon: BarChart3, label: "Demand Forecasting" },
      { icon: Users2, label: "Tourist Segmentation" },
    ],
  },
];

const PlatformArchitecture = () => (
  <section id="platform" className="section-padding">
    <div className="section-container">
      <SectionHeading
        badge="Architecture"
        title="3-Layer Platform Architecture"
        subtitle="An end-to-end intelligent tourism infrastructure from experience to insights"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {layers.map((layer, li) => (
          <motion.div
            key={layer.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: li * 0.15 }}
            className={`rounded-3xl border p-8 ${layer.color} relative`}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">{layer.title}</h3>
            <div className="space-y-4">
              {layer.items.map((item) => (
                <div key={item.label} className="flex items-center gap-3 bg-card rounded-2xl p-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center">
                    <item.icon className={`w-5 h-5 ${layer.iconColor}`} />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Animated arrow between columns */}
            {li < 2 && (
              <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center"
                >
                  <TrendingUp className="w-3 h-3 text-primary rotate-0" />
                </motion.div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PlatformArchitecture;
