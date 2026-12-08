import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { EditorialTicker } from "@/components/sections/editorial-ticker";
import { RoomsSection } from "@/components/sections/rooms-section";
import { ExperienceBentoSection } from "@/components/sections/experience-bento-section";
import { BookingSection } from "@/components/sections/booking-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { LocationSection } from "@/components/sections/location-section";
import { FaqSection } from "@/components/sections/faq-section";
import { Footer } from "@/components/sections/footer";
import { FloatingBookingBar } from "@/components/ui/floating-booking-bar";
import { GlobalVideoBackground } from "@/components/ui/global-video-background";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050B07] text-white selection:bg-[#C29D59] selection:text-[#050B07] overflow-x-clip">
      <div className="film-grain" aria-hidden="true" />
      <ScrollProgress />
      <GlobalVideoBackground />

      <Header />
      <main className="relative z-10">
        {/* 1. Hero + Quick Booking Bar */}
        <Hero />
        <EditorialTicker />

        {/* 2. Chalés & Suítes (immediate discovery & live date-aware pricing) */}
        <RoomsSection />

        {/* 3. Interactive Experience Bento (Rio, Café, Pet VIP, Lazer -> /experiencias) */}
        <ExperienceBentoSection />

        {/* 4. Direct Live Booking Engine */}
        <BookingSection />

        {/* 5. Social Proof */}
        <ReviewsSection />

        {/* 6. Location & Essential FAQ */}
        <LocationSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingBookingBar />
    </div>
  );
}
