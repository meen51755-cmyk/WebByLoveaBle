import { motion } from "framer-motion";
import { ArrowRight, Users, Brain, TrendingUp } from "lucide-react";
import CrowdBadge from "./CrowdBadge";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
    {/* Background */}
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl" />
    </div>

    <div className="section-container section-padding w-full">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Chiang Rai Province — AI-Powered Platform
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
            Transforming Tourism into an{" "}
            <span className="gradient-text">AI-Driven Economic Engine</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed">
            Real-time intelligence. Predictive analytics. Sustainable growth.
            A next-generation smart city platform for provincial tourism management.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#platform" className="btn-primary inline-flex items-center gap-2">
              Explore Platform <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#dashboard" className="btn-secondary-outline inline-flex items-center gap-2">
              View Live Intelligence
            </a>
          </div>
        </motion.div>

        {/* Right — floating cards */}
        <div className="relative hidden lg:block h-[500px]">
          {/* Card 1 — Live Crowd */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute top-0 right-0 card-elevated p-5 w-64 animate-float"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">Live Crowd Status</span>
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold mb-2">2,847</div>
            <div className="flex items-center gap-2">
              <CrowdBadge level="medium" />
              <span className="text-xs text-muted-foreground">White Temple</span>
            </div>
          </motion.div>

          {/* Card 2 — AI Recommendation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute top-40 left-0 card-elevated p-5 w-72 animate-float-delayed"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">AI Recommendation</span>
              <Brain className="w-4 h-4 text-accent" />
            </div>
            <p className="text-sm font-medium mb-2">Visit Blue Temple next</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <CrowdBadge level="low" />
              <span>15 min drive</span>
            </div>
          </motion.div>

          {/* Card 3 — Revenue KPI */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute bottom-8 right-8 card-elevated p-5 w-60 animate-float-slow"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground">Revenue Today</span>
              <TrendingUp className="w-4 h-4 text-secondary" />
            </div>
            <div className="text-2xl font-bold gradient-text-gold">฿12.4M</div>
            <span className="text-xs text-status-low font-medium">+18% vs last week</span>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
