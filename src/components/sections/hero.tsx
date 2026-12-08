"use client";

import React from "react";
import Image from "next/image";
import { Waves, Coffee, Heart, Wifi } from "lucide-react";
import { QuickBookingBar } from "@/components/ui/quick-booking-bar";
import { motion } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 px-4 sm:px-6 lg:px-8 bg-transparent overflow-visible">
      {/* Background Ambient Glow safely confined */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(194,157,89,0.14)_0%,transparent_70%)] -mr-48 -mt-32" />
        <div className="absolute bottom-0 left-0 w-[750px] h-[750px] bg-[radial-gradient(circle,rgba(27,59,43,0.28)_0%,transparent_70%)] -ml-48 -mb-32" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
        {/* Main Grid: Editorial Typography Left + Cinematic Stage Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Storytelling */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            {/* Decoration role: opacity-only fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 border border-white/[0.10] text-[#E6C994] font-mono text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur-xl shadow-lg"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C29D59]" aria-hidden="true" />
              <span>Pousada de Charme • Sana, RJ</span>
            </motion.div>

            {/* Lead role: Monumental Headline */}
            <motion.h1
              initial={{ opacity: 0, transform: "translateY(14px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.52, delay: 0.04, ease: EASE_OUT }}
              className="font-serif text-[clamp(2.1rem,4.5vw+0.85rem,4.25rem)] font-bold tracking-[-0.025em] text-white leading-[1.06] drop-shadow-md"
            >
              Onde o amor encontra calma, o rio dita o tempo e{" "}
              <span className="italic font-normal text-[#E6C994]">seu pet é família.</span>
            </motion.h1>

            {/* Support role: Subhead + Trust + 4 Pillars */}
            <motion.div
              initial={{ opacity: 0, transform: "translateY(12px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.48, delay: 0.11, ease: EASE_OUT }}
              className="space-y-5"
            >
              <p className="text-[15px] sm:text-lg text-zinc-200 font-light leading-relaxed max-w-[60ch] drop-shadow-sm">
                Chalés privativos com varanda e rede na Mata Atlântica do Sana. O silêncio para viver a dois, o aroma inesquecível de café passado com bolo quentinho pela manhã e um rio cristalino de nascente correndo dentro do quintal.
              </p>

              {/* Primary Trust Badge (Booking Award) */}
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-2 sm:py-1.5 rounded-2xl sm:rounded-full bg-black/60 border border-white/[0.12] shadow-xl text-xs text-white backdrop-blur-xl max-w-full tabular-nums">
                <div className="flex text-[#C29D59] text-xs tracking-tighter shrink-0" aria-hidden="true">
                  {"★".repeat(5)}
                </div>
                <span className="font-bold text-[#E6C994] whitespace-nowrap">9,4 para Casais</span>
                <span className="text-zinc-500 hidden sm:inline">•</span>
                <span className="text-zinc-200 font-medium whitespace-nowrap">9.1 no Booking</span>
                <span className="text-zinc-400 text-[11px] font-normal whitespace-nowrap">(+400 avaliações)</span>
              </div>

              {/* 4 Pillars Grid: calm 90/8/2 hairline chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-xl">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-200 backdrop-blur-md">
                  <Waves className="w-3.5 h-3.5 text-[#C29D59] shrink-0" />
                  <span className="truncate">Rio no Quintal</span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-200 backdrop-blur-md">
                  <Coffee className="w-3.5 h-3.5 text-[#E6C994] shrink-0" />
                  <span className="truncate">Café Incluso</span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-200 backdrop-blur-md">
                  <Heart className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span className="truncate">Pet Friendly VIP</span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-200 backdrop-blur-md">
                  <Wifi className="w-3.5 h-3.5 text-[#C29D59] shrink-0" />
                  <span className="truncate">Wi-Fi & Parking</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Specular Framed Editorial Photo Stage */}
          <motion.div
            initial={{ opacity: 0, transform: "scale(0.97)" }}
            animate={{ opacity: 1, transform: "scale(1)" }}
            transition={{ duration: 0.56, delay: 0.09, ease: EASE_OUT }}
            className="lg:col-span-5 relative"
          >
            <div className="specular-beam relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.65)] border border-white/[0.12] aspect-[4/3] sm:aspect-[4/5] max-h-[420px] sm:max-h-[560px] w-full hover-zoom">
              <Image
                src="/recanto/hero-pousada-real.jpg"
                alt="Chalés e quiosque em meio à natureza na Pousada Recanto dos Pássaros no Sana"
                fill
                priority
                fetchPriority="high"
                className="object-cover object-center hover-zoom-target"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B07]/90 via-transparent to-transparent" />

              {/* Couple Romance Badge on Image */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-white text-left">
                <span className="px-3 py-1 rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.16em] bg-black/65 text-[#E6C994] border border-white/[0.12] backdrop-blur-md shadow-md inline-block mb-2">
                  Chalés para Casais & Famílias
                </span>
                <p className="font-serif text-lg sm:text-2xl font-bold leading-snug drop-shadow-sm">
                  Acorde com a brisa da serra e a melodia das águas.
                </p>
              </div>
            </div>

            {/* Breakfast Floating Pill Tag */}
            <div className="obsidian-surface absolute top-3 right-3 sm:top-6 sm:-right-4 lg:-right-6 py-2 px-3 sm:py-2.5 sm:px-4 rounded-2xl flex items-center gap-2.5 sm:gap-3 text-white backdrop-blur-xl">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#C29D59]/50 shadow-md shrink-0">
                <Image
                  src="/recanto/xicara-cafe.jpg"
                  alt="Xícara de café colonial quentinho"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="text-left">
                <span className="block font-mono text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-[#E6C994]">
                  Café da Roça
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-white">Incluso na diária</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Quick Search Bar */}
        <motion.div
          initial={{ opacity: 0, transform: "translateY(16px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.48, delay: 0.17, ease: EASE_OUT }}
          className="mt-8 sm:mt-14 lg:mt-16 w-full max-w-4xl mx-auto"
        >
          <QuickBookingBar />
        </motion.div>
      </div>
    </section>
  );
}
