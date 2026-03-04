import Navbar from "@/components/smart-tourism/Navbar";
import HeroSection from "@/components/smart-tourism/HeroSection";
import PlatformArchitecture from "@/components/smart-tourism/PlatformArchitecture";
import DashboardPreview from "@/components/smart-tourism/DashboardPreview";
import SmartExperience from "@/components/smart-tourism/SmartExperience";
import RevenueEngine from "@/components/smart-tourism/RevenueEngine";
import DataFlywheel from "@/components/smart-tourism/DataFlywheel";
import Governance from "@/components/smart-tourism/Governance";
import Roadmap from "@/components/smart-tourism/Roadmap";
import Footer from "@/components/smart-tourism/Footer";

const Index = () => (
  <>
    <Navbar />
    <main>
      <HeroSection />
      <PlatformArchitecture />
      <DashboardPreview />
      <SmartExperience />
      <RevenueEngine />
      <DataFlywheel />
      <Governance />
      <Roadmap />
    </main>
    <Footer />
  </>
);

export default Index;
