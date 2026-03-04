import { Leaf } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="section-container section-padding !py-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CR</span>
            </div>
            <span className="font-bold text-sm">Smart Tourism</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Chiang Rai Smart Tourism Intelligence Platform — powering the next generation of sustainable tourism.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#platform" className="hover:text-foreground transition-colors">Architecture</a></li>
            <li><a href="#dashboard" className="hover:text-foreground transition-colors">Live Dashboard</a></li>
            <li><a href="#revenue" className="hover:text-foreground transition-colors">Revenue Engine</a></li>
            <li><a href="#governance" className="hover:text-foreground transition-colors">Governance</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4">Government</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition-colors">Smart City Initiative</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Partnerships</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">PDPA Compliance</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4">Sustainability</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition-colors">ESG Statement</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Carbon Impact</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Community Impact</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          &copy; 2026 Chiang Rai Smart Tourism Intelligence Platform. All rights reserved.
        </p>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Leaf className="w-3.5 h-3.5 text-primary" />
          <span>Sustainable Tourism Initiative</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
