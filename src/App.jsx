import { MotionConfig } from "framer-motion";
import { useRef, useState } from "react";
import { Footer } from "./components/Footer";
import { FounderSection } from "./components/FounderSection";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { LeadFormSection } from "./components/LeadFormSection";
import { Navbar } from "./components/Navbar";
import { ReviewsSection } from "./components/ReviewsSection";
import { ServicesSection } from "./components/ServicesSection";
import { VisitStudioSection } from "./components/VisitStudioSection";
import { QrPage } from "./pages/QrPage";

function isQrRoute() {
  if (typeof window === "undefined") return false;
  return window.location.pathname.replace(/\/+$/, "") === "/qr";
}

export function App() {
  const [preselectedService, setPreselectedService] = useState("Bridal");
  const nameInputRef = useRef(null);

  if (isQrRoute()) {
    return (
      <MotionConfig reducedMotion="user">
        <QrPage />
      </MotionConfig>
    );
  }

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
      <div className="min-h-screen bg-black text-ivory selection:bg-magenta selection:text-white">
        <Navbar />
        <main>
          {/* 1. Hero + 15% First-Time Home Service Offer + Ornate Gold Frame + Hexagon Collage */}
          <HeroSection onRequestCallback={() => scrollToForm()} />

          {/* 2. How It Works (Ivory background) */}
          <HowItWorksSection />

          {/* 3. Services (Magenta background, Ivory cards) */}
          <ServicesSection />

          {/* 4. Gallery (Black background, Gold frames) */}
          <GallerySection />

          {/* 5. Client Reviews (Blush background, White cards) */}
          <ReviewsSection />

          {/* 6. Founder Section (Plum background, Ivory card) */}
          <FounderSection />

          {/* 7. Book Slot Form (Black background, Ivory form card) */}
          <LeadFormSection
            selectedService={preselectedService}
            onServiceChange={setPreselectedService}
            nameInputRef={nameInputRef}
          />
        </main>

        {/* 7. Visit Us + Footer (Plum-to-Black vertical gradient) */}
        <div className="bg-gradient-to-b from-plum to-black">
          <VisitStudioSection />
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
