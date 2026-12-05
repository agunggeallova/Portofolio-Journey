import { ScrollProgressBar } from "../components/sakelar/Reveal";
import Navbar from "../components/sakelar/Navbar";
import Hero from "../components/sakelar/Hero";
import EcosystemMarquee from "../components/sakelar/EcosystemMarquee";
import AboutPortrait from "../components/sakelar/AboutPortrait";
import ProjectsSection from "../components/sakelar/ProjectsSection";
import AnimationStudioSection from "../components/sakelar/AnimationStudioSection";
import LabAndWriting from "../components/sakelar/LabAndWriting";
import TechStackShowcase from "../components/sakelar/TechStackShowcase";
import ExperienceSection from "../components/sakelar/ExperienceSection";
import FaqAndStatements from "../components/sakelar/FaqAndStatements";
import ContactFooter from "../components/sakelar/ContactFooter";
import FloatingScrollTop from "../components/sakelar/FloatingScrollTop";
import CursorGlow from "../components/CursorGlow";

export default function Home() {
  return (
    <div
      className="relative min-h-screen overflow-x-clip selection:bg-white/20"
      style={{ backgroundColor: "var(--sk-bg)", color: "var(--sk-fg)" }}
    >
      {/* Subtle Ambient Effects */}
      <div className="grain-overlay" aria-hidden="true" />
      <CursorGlow />

      <ScrollProgressBar />
      <Navbar />
      <main id="main">
        <Hero />
        <EcosystemMarquee />
        <AboutPortrait />
        <ProjectsSection />
        <AnimationStudioSection />
        <LabAndWriting />
        <TechStackShowcase />
        <ExperienceSection />
        <FaqAndStatements />
      </main>
      <ContactFooter />
      <FloatingScrollTop />
    </div>
  );
}
