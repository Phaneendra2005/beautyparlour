import { Navbar } from './components/Navbar';
import { HeroSequence } from './components/HeroSequence';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BridalSection } from './components/BridalSection';
import { LookbookSection } from './components/LookbookSection';
import { StudioSection } from './components/StudioSection';
import { AppointmentsVisitSection } from './components/AppointmentsVisitSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  return (
    <div className="min-h-screen bg-[#FFF9F6] text-[#493B3D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#493B3D] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#FFF9F6]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSequence />
        <AboutSection />
        <ServicesSection />
        <BridalSection />
        <LookbookSection />
        <StudioSection />
        <AppointmentsVisitSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
