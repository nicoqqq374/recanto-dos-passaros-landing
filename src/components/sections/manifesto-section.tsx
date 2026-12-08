"use client";

import React from "react";
import Image from "next/image";
import { Heart, Waves, Trees } from "lucide-react";
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ManifestoSection() {
  const pillars = [
    {
      num: "01",
      icon: Heart,
      title: "Intimidade & Conexão a Dois",
      tag: "Para Casais",
      description:
        "Chalés individuais afastados uns dos outros, sem paredes compartilhadas. Cama espaçosa e macia, varanda privativa com rede de casal voltada para a copa das árvores, banho quente demorado e noites frescas sob o céu estrelado da serra.",
      image: "/recanto/chales-individuais-jardim.jpg",
      highlight: "Privacidade absoluta para namorar e descansar",
    },
    {
      num: "02",
      icon: Waves,
      title: "O Rio que Cura a Rotina",
      tag: "Terapia da Natureza",
      description:
        "Um rio cristalino que nasce na serra corta o terreno da pousada. Deitar à beira d'água sob a sombra das árvores, mergulhar nas piscinas naturais de pedra ou brindar o entardecer com uma taça de vinho ouvindo apenas o som da correnteza.",
      image: "/recanto/rio-privado.jpg",
      highlight: "Bica d'água natural e remansos cristalinos na pousada",
    },
    {
      num: "03",
      icon: Trees,
      title: "Seu Pet Livre e sem Culpa",
      tag: "Hóspede de Honra",
      description:
        "Viajar por inteiro, sem a dor de deixar ninguém para trás. Gramados amplos para farejar e correr solto, ambiente seguro longe de carros e remansos de água rasa no rio onde os cachorros nadam felizes ao seu lado.",
      image: "/recanto/pet-natureza-fofo.jpg",
      highlight: "Muito verde e acolhimento sincero para o seu pet",
    },
  ];

  return (
    <section
      id="refugio"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.10] text-[#E6C994] font-mono text-[11px] font-medium uppercase tracking-[0.2em] shadow-xs backdrop-blur-md">
            <span>[ 01 / A FILOSOFIA DO RECANTO ]</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] text-white leading-[1.08]">
            Esqueça o relógio. Aqui o único compromisso é{" "}
            <span className="italic font-normal text-[#E6C994]">estar presente.</span>
          </h2>

          <p className="text-zinc-300 text-[15px] sm:text-lg font-light leading-relaxed max-w-[60ch] mx-auto">
            Deixe o estresse da cidade e as notificações para trás. Na Pousada Recanto dos Pássaros, o luxo é o ar puro da montanha, a água corrente no quintal e a tranquilidade de estar junto de quem você mais ama.
          </p>
        </div>

        {/* Swiss gap-px Hairline Bento Grid */}
        <motion.div
          initial={{ opacity: 0, transform: "translateY(16px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="specular-beam rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden border border-white/[0.08] bg-white/[0.08] grid grid-cols-1 lg:grid-cols-3 gap-px shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <SpotlightCard
                key={pillar.num}
                className="bg-[#070E0A] flex flex-col justify-between group hover-zoom backdrop-blur-2xl"
              >
                {/* Photo Frame */}
                <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-black/40">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover hover-zoom-target"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070E0A] via-black/25 to-black/30" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.16em] bg-[#0A140F]/90 text-[#E6C994] border border-white/[0.12] shadow-sm backdrop-blur-md">
                      {pillar.tag}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-white/40">
                      {pillar.num}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C29D59] shrink-0" />
                    <span className="text-zinc-200">{pillar.highlight}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4 text-left">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#C29D59]/10 border border-white/[0.08] flex items-center justify-center text-[#E6C994]">
                        <Icon className="w-5 h-5 text-[#C29D59]" />
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-serif text-3xl font-bold tabular-nums text-white/[0.06] select-none"
                      >
                        {pillar.num}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-[#E6C994] transition-colors duration-200 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-zinc-300 text-sm sm:text-[15px] font-light leading-relaxed max-w-[58ch]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
