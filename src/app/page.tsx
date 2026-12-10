import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { ExperienceBentoSection } from "@/components/sections/experience-bento-section";
import { BreakfastSection } from "@/components/sections/breakfast-section";
import { RoomsSection } from "@/components/sections/rooms-section";
import { BookingSection } from "@/components/sections/booking-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { LocationSection } from "@/components/sections/location-section";
import { FaqSection } from "@/components/sections/faq-section";
import { Footer } from "@/components/sections/footer";
import { FloatingBookingBar } from "@/components/ui/floating-booking-bar";
import { GlobalVideoBackground } from "@/components/ui/global-video-background";
import { LodgingSchema } from "@/components/ui/lodging-schema";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Pousada Recanto dos Pássaros",
    url: "https://pousadarecantosana.com.br",
    telephone: "+55-22-98105-4265",
    image: ["https://pousadarecantosana.com.br/recanto/hero-pousada-real.jpg"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Estrada do Sana",
      addressLocality: "Macaé",
      addressRegion: "RJ",
      addressCountry: "BR",
    },
    petsAllowed: true,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "9.1",
      bestRating: "10",
      reviewCount: "400",
    },
  };

  return (
    <div className="relative min-h-screen bg-[#050B07] text-white selection:bg-[#C29D59] selection:text-[#050B07] overflow-x-clip">
      <LodgingSchema data={jsonLd} />

      {/* Continuous Waterfall Ambient Background (preserved from v2-video-cachoeira) */}
      <GlobalVideoBackground />

      <Header />
      <main className="relative z-10">
        {/* 1. Hero + Quick Booking Bar */}
        <Hero />

        {/* 2. Café Colonial / Café da Roça Spotlight */}
        <BreakfastSection />

        {/* 3. Interactive Experience Showcase (Rio, Café, Pet VIP, Lazer -> /experiencias) */}
        <ExperienceBentoSection />

        {/* 4. Chalés & Suítes (live date-aware pricing) */}
        <RoomsSection />

        {/* 5. Live Booking Engine */}
        <BookingSection />

        {/* 6. Social Proof */}
        <ReviewsSection />

        {/* 7. Location & Essential FAQ */}
        <LocationSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingBookingBar />
    </div>
  );
}
