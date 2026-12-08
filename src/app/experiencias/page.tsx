import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { Header } from "@/components/layout/header";
import { ManifestoSection } from "@/components/sections/manifesto-section";
import { RiverSection } from "@/components/sections/river-section";
import { BreakfastSection } from "@/components/sections/breakfast-section";
import { PetVipSection } from "@/components/sections/pet-vip-section";
import { LeisureSection } from "@/components/sections/leisure-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { RulesSection } from "@/components/sections/rules-section";
import { Footer } from "@/components/sections/footer";
import { FloatingBookingBar } from "@/components/ui/floating-booking-bar";
import { GlobalVideoBackground } from "@/components/ui/global-video-background";

export const metadata: Metadata = {
  title: "Experiências, Rio Privativo & Café da Roça | Pousada Recanto dos Pássaros",
  description:
    "Conheça o rio cristalino dentro da pousada, piscinas naturais, deck solário, café da manhã colonial artesanal incluso, área de lazer e acolhimento 100% Pet Friendly no Sana, Macaé RJ.",
};

export default function ExperienciasPage() {
  return (
    <div className="relative min-h-screen bg-[#050B07] text-white selection:bg-[#C29D59] selection:text-[#050B07] overflow-x-clip">
      <div className="film-grain" aria-hidden="true" />
      <GlobalVideoBackground />
      <Header />

      <main className="relative z-10 pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-[#E6C994] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C29D59]" />
            <span>Voltar para a página inicial</span>
          </Link>
          <Link
            href="/reservar"
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] text-xs font-bold transition-all"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Consultar disponibilidade</span>
          </Link>
        </div>

        <ManifestoSection />
        <RiverSection />
        <BreakfastSection />
        <PetVipSection />
        <LeisureSection />
        <GallerySection />
        <RulesSection />
      </main>

      <Footer />
      <FloatingBookingBar />
    </div>
  );
}
