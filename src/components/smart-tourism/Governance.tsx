import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Shield, Lock, KeyRound, UserCheck } from "lucide-react";

const badges = [
  { icon: Shield, title: "PDPA Compliant", desc: "Full compliance with Thailand's Personal Data Protection Act" },
  { icon: KeyRound, title: "Role-Based Access", desc: "Granular permissions for government, operators, and analysts" },
  { icon: Lock, title: "Encrypted Pipeline", desc: "End-to-end encryption for all data in transit and at rest" },
  { icon: UserCheck, title: "Consent Management", desc: "Tourist consent tracking and data rights management" },
];

const Governance = () => (
  <section id="governance" className="section-padding bg-muted/50">
    <div className="section-container">
      <SectionHeading
        badge="Security"
        title="Enterprise Governance & Security"
        subtitle="Built for government-grade compliance and data sovereignty"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {badges.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-elevated p-6 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <b.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">{b.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Governance;
