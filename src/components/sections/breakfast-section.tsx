"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Coffee, Clock, Sparkles, Utensils, Star, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BREAKFAST_PHOTOS = [
  {
    src: "/recanto/cafe-real-1.jpg",
    alt: "Bolos caseiros de doce de leite e chocolate com frutas frescas no café da manhã",
  },
  {
    src: "/recanto/cafe-real-2.jpg",
    alt: "Mesa farta de café colonial com bolos caseiros, frutas e panelas de barro",
  },
  {
    src: "/recanto/cafe-real-3.jpg",
    alt: "Buffet colonial completo com pão de queijo, ovos mexidos, frios e milho verde",
  },
  {
    src: "/recanto/cafe-real-4.jpg",
    alt: "Bolos artesanais saindo quentinhos com frutas tropicais e sucos naturais",
  },
  {
    src: "/recanto/cafe-real-5.jpg",
    alt: "Pudim de leite condensado caseiro, broas, frutas e bolos da roça",
  },
  {
    src: "/recanto/cafe-real-6.jpg",
    alt: "Bolo de limão artesanal e buffet completo cercado pelo jardim da pousada",
  },
  {
    src: "/recanto/cafe-roca-buffet.jpg",
    alt: "Buffet completo de café da manhã colonial na Pousada Recanto dos Pássaros no Sana",
  },
];

export function BreakfastSection() {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % BREAKFAST_PHOTOS.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused]);
  const highlights = [
    {
      icon: Coffee,
      title: "Café Excepcional",
      badge: "Nota 9.4",
      desc: "Classificado como excepcional pelos hóspedes no Booking: buffet completo farto e opções continentais frescas.",
    },
    {
      icon: Clock,
      title: "Sem Hora Marcada",
      badge: "Ritmo Natural",
      desc: "Servido com calma e fartura até mais tarde para você acordar no ritmo sereno do seu corpo, sem despertador.",
    },
    {
      icon: Utensils,
      title: "Fornadas da Roça",
      badge: "Feito no Dia",
      desc: "Bolos caseiros de fubá, cenoura com cobertura e milho saindo quentinhos do forno todas as manhãs.",
    },
    {
      icon: Sparkles,
      title: "Sabor da Serra",
      badge: "Artesanal",
      desc: "Pães artesanais macios, queijos da região, frutas da estação e aquele café coado acolhendo sua manhã ao som do rio.",
    },
  ];

  const handleScrollToRooms = () => {
    const el = document.getElementById("chales");
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="cafe"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      {/* Warm morning sun ambient glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(194,157,89,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Text, Booking Score & Sensory Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6 text-left glass-copy rounded-[2rem] p-5 sm:p-7"
          >
            {/* Header Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C29D59]/40 text-[#E6C994] text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-xs">
                <Coffee className="w-3.5 h-3.5 text-[#C29D59]" />
                <span>O Grande Destaque do Recanto</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#C29D59]/20 text-[#E6C994] border border-[#C29D59]/45">
                <div className="flex text-[#C29D59]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#C29D59]" />
                  ))}
                </div>
                <span>9.4 no Booking.com</span>
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              O despertar com o perfume acolhedor do{" "}
              <span className="italic font-normal text-[#E6C994]">café da roça.</span>
            </h2>

            <p className="text-zinc-300 text-[15px] sm:text-lg font-light leading-relaxed max-w-[60ch]">
              Acreditamos que a melhor parte de viajar a dois ou em família é acordar sem hora marcada. Nosso café colonial é um ritual diário de afeto: uma mesa farta e colorida com receitas caseiras de família, bolos quentinhos que perfumam o salão e o privilégio de saborear tudo com calma ouvindo o canto dos passarinhos da serra.
            </p>

            {/* 4 Feature Cards with Golden Accents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div
                    key={i}
                    className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#0A140F]/90 to-[#050B07]/90 border border-[#C29D59]/30 shadow-xl hover:border-[#C29D59]/60 hover:-translate-y-0.5 transition-all backdrop-blur-xl group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-8 h-8 rounded-xl bg-[#C29D59]/15 border border-[#C29D59]/30 flex items-center justify-center text-[#E6C994] group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4 text-[#C29D59]" />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#E6C994] bg-[#C29D59]/10 px-2 py-0.5 rounded-full border border-[#C29D59]/25">
                        {h.badge}
                      </span>
                    </div>
                    <span className="font-serif font-bold text-base sm:text-lg text-white block mb-1 group-hover:text-[#E6C994] transition-colors">
                      {h.title}
                    </span>
                    <span className="text-xs sm:text-[13px] text-zinc-300 font-light leading-relaxed block">
                      {h.desc}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Direct CTA to Accommodations with Breakfast Included */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleScrollToRooms}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] font-bold text-sm shadow-[0_0_25px_rgba(194,157,89,0.35)] hover:shadow-[0_0_35px_rgba(194,157,89,0.55)] transition-all hover:scale-[1.02] active:scale-95 cursor-pointer text-center"
              >
                <span>Ver Chalés com Café Colonial Incluso</span>
                <ArrowRight className="w-4 h-4 text-[#050B07]" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Editorial Photo Canvas with Floating Guest Praise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative flex flex-col"
          >
            {/* Main Picture Frame — Auto-advancing every 2s with subtle Ken Burns motion */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden aspect-[4/5] sm:aspect-[4/5] w-full min-h-[420px] sm:min-h-[540px] shadow-[0_25px_60px_rgba(0,0,0,0.65)] border-2 border-white/20 group bg-black/40"
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={BREAKFAST_PHOTOS[photoIndex].src}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={BREAKFAST_PHOTOS[photoIndex].src}
                    alt={BREAKFAST_PHOTOS[photoIndex].alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={photoIndex === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle ambient lighting vignette that leaves the food crisp and bright */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none z-[1]" />

              {/* Top Pill + Interactive Slide Dots */}
              <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 z-10 flex items-center justify-between gap-2">
                <span className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#0A140F]/90 text-[#E6C994] border border-[#C29D59]/45 shadow-lg backdrop-blur-md">
                  Incluso em Todas as Diárias
                </span>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#0A140F]/75 border border-white/15 backdrop-blur-md">
                  {BREAKFAST_PHOTOS.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`Ver foto ${idx + 1} do café da manhã`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === photoIndex
                          ? "w-4 bg-[#E6C994]"
                          : "w-1.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Desktop Floating Sensory Quote (inside photo on sm+) */}
              <div className="hidden sm:block absolute bottom-6 left-6 right-6 text-white text-left z-10">
                <div className="p-5 rounded-2xl bg-[#0A140F]/85 backdrop-blur-xl border border-[#C29D59]/35 shadow-xl">
                  <div className="flex items-center gap-1.5 text-[#E6C994] mb-1.5 text-xs font-semibold">
                    <Coffee className="w-3.5 h-3.5" />
                    <span>Experiência Matinal Inesquecível</span>
                  </div>
                  <p className="font-serif text-base sm:text-lg font-bold text-white leading-snug drop-shadow-sm">
                    &ldquo;O bolo de milho quentinho saindo do forno e o café no bule ouvindo o som do rio não têm preço.&rdquo;
                  </p>
                  <span className="text-[11px] text-zinc-300 mt-1.5 block font-light">
                    Avaliação 10/10 no Booking.com • Casal de hóspedes
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Sensory Quote (sits neatly below the photo so the entire buffet table is 100% visible) */}
            <div className="sm:hidden mt-3.5 text-white text-left">
              <div className="p-4 rounded-2xl bg-[#0A140F]/90 backdrop-blur-xl border border-[#C29D59]/35 shadow-lg">
                <div className="flex items-center gap-1.5 text-[#E6C994] mb-1 text-xs font-semibold">
                  <Coffee className="w-3.5 h-3.5" />
                  <span>Experiência Matinal Inesquecível</span>
                </div>
                <p className="font-serif text-sm font-bold text-white leading-snug">
                  &ldquo;O bolo de milho quentinho saindo do forno e o café no bule ouvindo o som do rio não têm preço.&rdquo;
                </p>
                <span className="text-[10px] text-zinc-300 mt-1 block font-light">
                  Avaliação 10/10 no Booking.com • Casal de hóspedes
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
