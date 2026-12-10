"use client";

import React, { useState, useEffect } from "react";
import { Calendar } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useBooking } from "@/context/booking-context";

export function FloatingBookingBar() {
  const { openBooking, rooms } = useBooking();
  const prices = rooms.map((room) => room.price).filter((price) => price > 0);
  const minimumPrice = prices.length ? Math.min(...prices) : 300;
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const target = document.getElementById("reservas");
    const footer = document.querySelector("footer");

    const observer = new IntersectionObserver(
      (entries) => {
        // When booking engine or footer enters the screen, hide the floating bar so it never covers forms or copyright/contact
        const isCovering = entries.some((entry) => entry.isIntersecting);
        setIsVisible(!isCovering);
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
    );

    if (target) observer.observe(target);
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const handleBookingAction = () => {
    const el = document.getElementById("reservas");
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      openBooking();
    }
  };

  return (
    <div
      role="region"
      aria-label="Barra de reserva rápida"
      className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-6 left-0 right-0 z-40 flex justify-center px-2.5 sm:px-4 pointer-events-none transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 pointer-events-none translate-y-8"
      }`}
    >
      <div className="pointer-events-auto w-auto max-w-[calc(100vw-1.5rem)] pl-4 pr-2 py-1.5 sm:pl-5 sm:pr-2.5 sm:py-2 rounded-full bg-[#122218]/95 backdrop-blur-2xl border border-[#C29D59]/45 hover:border-[#C29D59]/70 shadow-[0_16px_42px_rgba(20,34,26,0.38)] flex items-center justify-center gap-3 sm:gap-4 text-white transition-all duration-300 overflow-hidden">
        
        {/* Left Side: Direct WhatsApp Reservation CTA */}
        <a
          href="https://wa.me/5522981054265?text=Ol%C3%A1%2C+gostaria+de+fazer+uma+reserva+direta+na+Pousada+Recanto+dos+P%C3%A1ssaros"
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 min-h-[40px] sm:min-h-[44px] flex flex-col justify-center text-left leading-tight cursor-pointer group/wa select-none active:scale-[0.98] transition-transform"
          title="Fazer reserva diretamente pelo WhatsApp"
        >
          <div className="flex items-center gap-1.5 mb-0.5 min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C29D59] animate-pulse shrink-0" />
            <span className="text-[9.5px] sm:text-[10px] text-zinc-200 group-hover/wa:text-[#E6C994] font-semibold uppercase tracking-wider transition-colors truncate">
              Reserva Direta
            </span>
          </div>
          <div className="flex items-baseline gap-1 whitespace-nowrap">
            <span className="text-[11px] sm:text-xs text-zinc-200 font-light">Pelo</span>
            <span className="text-white font-bold text-[12.5px] sm:text-sm tracking-tight font-sans">
              WhatsApp
            </span>
          </div>
        </a>

        {/* Vertical divider */}
        <div className="h-6 sm:h-7 w-px bg-white/15 shrink-0" aria-hidden="true" />

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* WhatsApp Direct Concierge — Official WhatsApp Green, Optically Centered */}
          <a
            href="https://wa.me/5522981054265?text=Ol%C3%A1%2C+gostaria+de+consultar+disponibilidade+na+Pousada+Recanto+dos+P%C3%A1ssaros"
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[40px] min-h-[40px] w-10 h-10 sm:min-w-[44px] sm:min-h-[44px] sm:w-11 sm:h-11 rounded-full bg-[#25D366] hover:bg-[#20BD5A] active:scale-95 text-white border border-white/25 shadow-[0_4px_18px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.65)] flex items-center justify-center leading-none transition-all group cursor-pointer shrink-0"
            aria-label="Falar no WhatsApp"
            title="Tirar dúvidas no WhatsApp"
          >
            <WhatsAppIcon className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] block translate-x-[0.5px] -translate-y-[0.5px] text-white group-hover:scale-110 transition-all" />
          </a>

          {/* Reservar Agora Primary Button */}
          <button
            type="button"
            onClick={handleBookingAction}
            className="min-h-[40px] sm:min-h-[44px] flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#14221A] bg-[#C29D59] hover:bg-[#D4AF67] active:bg-[#B8924E] active:scale-95 shadow-[0_0_20px_rgba(194,157,89,0.35)] hover:shadow-[0_0_30px_rgba(194,157,89,0.55)] transition-all cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#14221A]" />
            <span>Reservar</span>
          </button>
        </div>

      </div>
    </div>
  );
}
