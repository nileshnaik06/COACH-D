import { Suspense, lazy } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

// Lazy load non-critical components
const AboutSection = lazy(() => import("@/components/AboutSection"));
const ProgramsSection = lazy(() => import("@/components/ProgramsSection"));
const TransformationsSection = lazy(() =>
  import("@/components/TransformationsSection")
);
const ReviewsSection = lazy(() => import("@/components/ReviewsSection"));
const MotivationSection = lazy(() => import("@/components/MotivationSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const Footer = lazy(() => import("@/components/Footer"));
const WhatsAppFAB = lazy(() => import("@/components/WhatsAppFAB"));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      <p className="text-muted-foreground text-sm">Loading...</p>
    </div>
  </div>
);

const Index = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <Suspense fallback={<LoadingFallback />}>
        <AboutSection />
        <ProgramsSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <TransformationsSection />
        <ReviewsSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <MotivationSection />
        <ContactSection />
        <Footer />
      </Suspense>
      <Suspense fallback={null}>
        <WhatsAppFAB />
      </Suspense>
    </div>
  );
};

export default Index;
