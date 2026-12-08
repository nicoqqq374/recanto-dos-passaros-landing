import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { BookingSection } from "@/components/sections/booking-section";
import { Footer } from "@/components/sections/footer";
import { GlobalVideoBackground } from "@/components/ui/global-video-background";

export const metadata: Metadata = {
  title: "Reserva Direta Oficial | Pousada Recanto dos Pássaros - Sana RJ",
  description:
    "Consulte disponibilidade em tempo real, tarifas oficiais, pacotes e garanta sua reserva direta na Pousada Recanto dos Pássaros no Sana, Macaé RJ.",
};

export default function ReservarPage() {
  return (
    <div className="relative min-h-screen bg-[#050B07] text-white selection:bg-[#C29D59] selection:text-[#050B07] overflow-x-clip">
      <div className="film-grain" aria-hidden="true" />
      <GlobalVideoBackground />
      <Header />

      <main className="relative z-10 pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-[#E6C994] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C29D59]" />
            <span>Voltar para a pousada</span>
          </Link>
        </div>

        <BookingSection />
      </main>

      <Footer />
    </div>
  );
}
