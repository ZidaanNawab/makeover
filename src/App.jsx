import { MotionConfig } from "framer-motion";
import { useRef, useState } from "react";
import { ClassesSection } from "./components/ClassesSection";
import { Footer } from "./components/Footer";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { LeadFormSection } from "./components/LeadFormSection";
import { Navbar } from "./components/Navbar";
import { ServicesSection } from "./components/ServicesSection";
import { VisitStudioSection } from "./components/VisitStudioSection";

export function App() {
  const [preselectedService, setPreselectedService] = useState("Bridal");
  const nameInputRef = useRef(null);

  const scrollToForm = (serviceName) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    const formEl = document.getElementById("book-now");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-ivory selection:bg-magenta selection:text-white">
        <Navbar />
        <main>
          {/* 1. Hero + Merged 20% OFF Offer Badge + Hexagon Collage */}
          <HeroSection onRequestCallback={() => scrollToForm()} />

          {/* 2. How It Works (3 Steps) */}
          <HowItWorksSection />

          {/* 3. Services + Starting From Prices + Extras */}
          <ServicesSection onSelectService={(srv) => scrollToForm(srv)} />

          {/* 4. Classes ("Learn the Art") */}
          <ClassesSection />

          {/* 5. Gallery + Lightbox + Instagram CTA */}
          <GallerySection />

          {/* 6. Lead Booking Form -> WhatsApp + Thank You */}
          <LeadFormSection
            selectedService={preselectedService}
            onServiceChange={setPreselectedService}
            nameInputRef={nameInputRef}
          />

          {/* 7. Visit Studio + Maps Embed + Directions */}
          <VisitStudioSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
