import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading = ({ badge, title, subtitle, light }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="text-center mb-16"
  >
    {badge && (
      <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${light ? "bg-white/10 text-white/80" : "bg-primary/10 text-primary"}`}>
        {badge}
      </span>
    )}
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${light ? "text-white" : ""}`}>{title}</h2>
    {subtitle && <p className={`text-lg max-w-2xl mx-auto ${light ? "text-white/60" : "text-muted-foreground"}`}>{subtitle}</p>}
  </motion.div>
);

export default SectionHeading;
