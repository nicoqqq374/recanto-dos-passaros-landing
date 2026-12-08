"use client";

import React from "react";
import Image from "next/image";
import { Waves, ArrowRight, Droplets } from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { motion } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function RiverSection() {
  const { openBooking } = useBooking();

  const riverHighlights = [
    {
      num: "01",
      title: "Banho de rio privativo e revigorante",
      desc: "Água límpida e fresca de nascente para mergulhar de mãos dadas ou brincar com seu pet nos dias de sol.",
    },
    {
      num: "02",
      title: "Decks de contemplação sob a sombra",
      desc: "Espreguiçadeiras sob a copa das árvores para ler sem pressa, ouvir os passarinhos e brindar com uma taça de vinho ao entardecer.",
    },
    {
      num: "03",
      title: "Piscinas naturais e remansos de água pura",
      desc: "Poços de pedra formados pela correnteza ideais para se refrescar com privacidade e tranquilidade.",
    },
  ];

  return (
    <section
      id="rio"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-transparent text-white relative overflow-hidden border-y border-white/[0.08]"
    >
      {/* Subtle warm golden ambient glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(194,157,89,0.13)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[680px] h-[680px] bg-[radial-gradient(circle,rgba(27,59,43,0.2)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Visual Showcase of the River */}
          <motion.div
            initial={{ opacity: 0, transform: "translateY(16px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="specular-beam relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden aspect-[4/3] sm:aspect-[4/5] min-h-[380px] sm:min-h-[500px] shadow-[0_25px_60px_rgba(0,0,0,0.65)] border border-white/[0.12] hover-zoom bg-[#07100A] w-full">
              <Image
                src="/recanto/rio-descanso-esteira.jpg"
                alt="Rio cristalino correndo dentro da Pousada Recanto dos Pássaros no Sana"
                fill
                className="object-cover hover-zoom-target"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B07]/90 via-transparent to-transparent" />

              <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                <span className="px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-medium bg-black/65 text-[#E6C994] uppercase tracking-[0.16em] backdrop-blur-md shadow-md flex items-center gap-1.5 border border-white/[0.12]">
                  <Droplets className="w-3.5 h-3.5 text-[#C29D59]" />
                  <span>Exclusividade do Recanto</span>
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-left">
                <h3 className="font-serif text-xl sm:text-3xl font-bold text-white drop-shadow-sm">
                  O rio que corre dentro da pousada
                </h3>
                <p className="text-zinc-200 text-xs sm:text-sm font-light mt-1">
                  Águas puras e cristalinas que nascem na serra e serpenteiam o nosso jardim.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative + Hairline-Divided List */}
          <motion.div
            initial={{ opacity: 0, transform: "translateY(16px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-6 space-y-5 sm:space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 border border-white/[0.10] text-[#E6C994] font-mono text-[11px] font-medium uppercase tracking-[0.2em] backdrop-blur-xl shadow-lg">
              <Waves className="w-3.5 h-3.5 text-[#C29D59]" />
              <span>[ 04 / O RIO PRIVATIVO ]</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white leading-[1.08] drop-shadow-md">
              A terapia das águas correntes que{" "}
              <span className="italic font-normal text-[#E6C994]">lava as tensões da cidade.</span>
            </h2>

            <p className="text-zinc-200 text-[15px] sm:text-lg font-light leading-relaxed max-w-[60ch]">
              Não precisamos de quadros na parede: a própria Mata Atlântica e as águas correntes são a nossa obra viva. Um trecho exclusivo de rio límpido e calmo passa a poucos passos do seu chalé, criando piscinas naturais perfeitas para um banho revigorante a qualquer hora do dia.
            </p>

            {/* Hairline-divided architectural list (distinct cadence from card grids) */}
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {riverHighlights.map((item) => (
                <li key={item.num} className="py-4 sm:py-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#C29D59] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <strong className="text-white font-serif font-bold block text-base sm:text-lg">
                      {item.title}
                    </strong>
                    <span className="text-zinc-300 text-sm font-light leading-relaxed block mt-1 max-w-[56ch]">
                      {item.desc}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBooking()}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C29D59] hover:bg-[#D4AF67] active:bg-[#B8924E] text-[#050B07] font-bold text-sm shadow-[0_0_25px_rgba(194,157,89,0.3)] hover:shadow-[0_0_32px_rgba(194,157,89,0.5)] hover-btn-scale active:scale-[0.97] cursor-pointer"
              >
                <span>Garantir Chalé com Vista para a Natureza</span>
                <ArrowRight className="w-4 h-4 text-[#050B07] shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
