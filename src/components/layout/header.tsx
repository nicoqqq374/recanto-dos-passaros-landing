"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Calendar, ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useBooking } from "@/context/booking-context";
import { motion, AnimatePresence } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Header() {
  const { openBooking } = useBooking();
  const [isScrolled, setIsScrolled] = useState(false);
  const isScrolledRef = useRef(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20;
      if (next !== isScrolledRef.current) {
        isScrolledRef.current = next;
        setIsScrolled(next);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape & lock background scroll
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    {
      href: "/#chales",
      shortLabel: "Chalés",
      fullLabel: "Chalés & Suítes",
      visibility: "flex",
    },
    {
      href: "/experiencias",
      shortLabel: "Experiências",
      fullLabel: "Experiências & Rio",
      visibility: "flex",
    },
    {
      href: "/#avaliacoes",
      shortLabel: "Avaliações",
      fullLabel: "Avaliações 9.1",
      visibility: "flex",
    },
    {
      href: "/#localizacao",
      shortLabel: "Localização",
      fullLabel: "Como Chegar",
      visibility: "hidden xl:flex",
    },
    {
      href: "/reservar",
      shortLabel: "Tarifas",
      fullLabel: "Reserva Direta",
      visibility: "flex",
    },
  ];

  const WHATSAPP_URL =
    "https://wa.me/5522981054265?text=Ol%C3%A1%2C+gostaria+de+informa%C3%A7%C3%B5es+sobre+reservas+na+Pousada+Recanto+dos+P%C3%A1ssaros";

  const handleBookingClick = () => {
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-2.5 chrome-translucent border-b transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isScrolled
          ? "border-[#C29D59]/25 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
          : "border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
      }`}
    >
      <div className="max-w-[1536px] w-full mx-auto px-3 sm:px-5 lg:px-6 xl:px-8 flex items-center justify-between gap-1.5 sm:gap-3 xl:gap-4">
        {/* Brand Logo & Wordmark */}
        <Link
          href="#"
          className="flex items-center gap-1.5 sm:gap-2.5 group hover-zoom shrink min-w-0 select-none rounded-xl py-0.5 pressable"
        >
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 shrink-0 aspect-square overflow-hidden rounded-full border border-white/10 shadow-xs hover-zoom-target">
            <Image
              src="/logo.png"
              alt="Logo Pousada Recanto dos Pássaros Sana Chalés"
              fill
              className="object-contain"
              sizes="40px"
              priority
            />
          </div>

          <div className="flex flex-col text-left min-w-0">
            <span className="font-serif text-[13px] sm:text-base xl:text-lg 2xl:text-xl font-bold tracking-tight text-white group-hover:text-[#E6C994] transition-colors duration-200 truncate leading-tight">
              Recanto dos Pássaros
            </span>
            <span className="font-mono text-[8px] sm:text-[9.5px] tracking-[0.18em] uppercase font-medium text-[#E6C994]/90 truncate flex items-center gap-1.5 mt-0.5">
              <span>Sana</span>
              <span className="opacity-40">•</span>
              <span>Macaé RJ</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Principal"
          className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 text-xs xl:text-[13px] font-medium text-zinc-200 shrink min-w-0"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative min-h-[36px] xl:min-h-[38px] px-2.5 xl:px-3 py-1 rounded-full items-center text-zinc-300 hover:text-white hover:bg-white/[0.08] active:scale-[0.97] transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] whitespace-nowrap ${link.visibility}`}
            >
              <span className="min-[1680px]:hidden">{link.shortLabel}</span>
              <span className="hidden min-[1680px]:inline">{link.fullLabel}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Header Actions */}
        <div className="hidden sm:flex items-center gap-1.5 xl:gap-2.5 shrink-0 ml-auto">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 xl:gap-2 min-h-[36px] xl:min-h-[40px] px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold hover-btn-scale active:scale-[0.97] bg-white/[0.06] hover:bg-[#1B3B2B] text-white border border-white/[0.12] hover:border-[#C29D59]/50 shadow-xs cursor-pointer group whitespace-nowrap"
            aria-label="Falar no WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#E6C994] shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleBookingClick}
            className="flex items-center gap-1.5 xl:gap-2 min-h-[36px] xl:min-h-[40px] px-3.5 xl:px-4 py-1.5 rounded-full bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] font-bold text-xs xl:text-sm shadow-[0_0_20px_rgba(194,157,89,0.28)] hover:shadow-[0_0_28px_rgba(194,157,89,0.45)] hover-btn-scale active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#050B07] shrink-0" />
            <span className="hidden min-[1680px]:inline">Reservar Chalé</span>
            <span className="min-[1680px]:hidden">Reservar</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0 ml-auto">
          <button
            type="button"
            onClick={handleBookingClick}
            className="flex items-center justify-center gap-1 min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-full bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] font-bold text-xs shadow-md active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-[#050B07] shrink-0" />
            <span>Reservar</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="min-w-[38px] min-h-[38px] w-9.5 h-9.5 sm:w-10 sm:h-10 rounded-xl border border-white/[0.15] bg-white/[0.08] active:bg-white/20 text-white flex items-center justify-center transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-[58px] h-[calc(100dvh-58px)] bg-[#050B07]/65 backdrop-blur-xs z-40 lg:hidden overscroll-contain"
              aria-hidden="true"
            />

            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, transform: "translateY(-10px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              exit={{ opacity: 0, transform: "translateY(-8px)" }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="relative z-50 lg:hidden bg-[#0A140F]/95 backdrop-blur-2xl border-b border-white/[0.1] px-4 sm:px-6 py-5 shadow-[0_25px_50px_rgba(0,0,0,0.6)] max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain"
            >
              <nav aria-label="Menu Mobile" className="flex flex-col space-y-1 text-left">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[48px] px-3.5 py-3 rounded-xl text-[15px] font-semibold text-zinc-100 hover:bg-white/[0.08] active:bg-white/[0.14] active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] border-b border-white/[0.06] last:border-b-0"
                  >
                    <span>{link.fullLabel}</span>
                    <ChevronRight className="w-4 h-4 text-[#C29D59]" />
                  </Link>
                ))}

                <div className="pt-4 mt-2 border-t border-white/[0.08] flex flex-col gap-2.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 min-h-[48px] py-3 px-4 rounded-xl bg-white/[0.08] hover:bg-[#1B3B2B] text-white border border-white/[0.15] font-semibold text-sm shadow-xs active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#E6C994]" />
                    <span>Falar no WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleBookingClick();
                    }}
                    className="flex items-center justify-center gap-2 min-h-[48px] py-3 px-4 rounded-xl bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] font-bold text-sm shadow-md active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#050B07]" />
                    <span>Consultar Disponibilidade</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
