"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Waves, Coffee, Heart, Sparkles, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ExperienceTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  bullets: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const EXPERIENCE_TABS: ExperienceTab[] = [
  {
    id: "rio",
    label: "Rio Privativo",
    badge: "Águas de Nascente no Quintal",
    title: "Piscinas naturais e",
    highlight: "deck solário exclusivo.",
    description:
      "Um rio cristalino de serra atravessa o jardim da pousada. Desça do seu chalé em poucos passos para relaxar nas espreguiçadeiras do deck, ouvir a corredeira e mergulhar sem sair do refúgio.",
    image: "/recanto/piscina-natural-rio.jpg",
    imageAlt: "Piscina natural de rio cristalino dentro da Pousada Recanto dos Pássaros",
    secondaryImage: "/recanto/deck-solario-rio.jpg",
    secondaryAlt: "Deck solário com espreguiçadeiras à beira do rio no Sana",
    bullets: [
      "Acesso plano e seguro dentro da propriedade",
      "Deck solário de madeira com espreguiçadeiras",
      "Bar & drinks servidos à beira d'água",
    ],
    icon: Waves,
  },
  {
    id: "cafe",
    label: "Café da Roça",
    badge: "Incluso em Todas as Diárias",
    title: "Aroma de café coado",
    highlight: "e bolo quentinho.",
    description:
      "Avaliado como excepcional pelos hóspedes no Booking.com. Mesa farta com receitas caseiras da serra, pães artesanais, queijos frescos, frutas da estação e café passado na hora sem pressa.",
    image: "/recanto/cafe-roca-buffet.jpg",
    imageAlt: "Buffet de café da manhã colonial artesanal da Pousada Recanto dos Pássaros",
    secondaryImage: "/recanto/xicara-cafe.jpg",
    secondaryAlt: "Xícara de café da roça servido quentinho",
    bullets: [
      "100% incluso na diária sem taxas extras",
      "Bolos caseiros, pães artesanais e queijos da serra",
      "Salão panorâmico rodeado de verde e pássaros",
    ],
    icon: Coffee,
  },
  {
    id: "pet",
    label: "Pet Friendly VIP",
    badge: "Seu Pet é Família de Verdade",
    title: "Liberdade no gramado",
    highlight: "e banho de rio.",
    description:
      "Aqui seu companheiro de quatro patas é bem-vindo nos chalés, jardins e áreas externas. Amplo terreno plano, natureza preservada e clima tranquilo para curtir a viagem inteira sem culpa.",
    image: "/recanto/pet-natureza.jpg",
    imageAlt: "Pet aproveitando o gramado e natureza na Pousada Recanto dos Pássaros",
    secondaryImage: "/recanto/pet-beagle.jpg",
    secondaryAlt: "Cachorro relaxando na pousada pet friendly no Sana",
    bullets: [
      "Chalés térreos com varanda privativa e fácil acesso",
      "Jardim amplo e seguro para correr em meio à mata",
      "Acolhimento carinhoso de toda a equipe",
    ],
    icon: Heart,
  },
  {
    id: "lazer",
    label: "Lazer & Silêncio",
    badge: "Descanso & Conexão na Serra",
    title: "Redes, sinuca e",
    highlight: "noites estreladas.",
    description:
      "Alterne entre o silêncio absoluto da Mata Atlântica na rede da sua varanda e momentos leves na piscina, salão de jogos com bilhar/ping-pong, trilhas do Sana e quiosque à beira-rio.",
    image: "/recanto/piscina-serra.jpg",
    imageAlt: "Piscina cercada pelas montanhas do Sana",
    secondaryImage: "/recanto/sinuca-jogos.jpg",
    secondaryAlt: "Salão de jogos coberto com mesa de sinuca",
    bullets: [
      "Piscina com vista aberta para as montanhas",
      "Salão coberto com sinuca, ping-pong e redes",
      "Política de silêncio noturno (22h às 08h)",
    ],
    icon: Sparkles,
  },
];

export function ExperienceBentoSection() {
  const [activeId, setActiveId] = useState<string>("rio");
  const active = EXPERIENCE_TABS.find((t) => t.id === activeId) || EXPERIENCE_TABS[0];

  return (
    <section
      id="experiencias"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Link to full editorial page */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12 glass-copy rounded-[2rem] p-5 sm:p-7">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 border border-[#C29D59]/40 text-[#E6C994] text-xs font-semibold uppercase tracking-wider backdrop-blur-xl">
              <Sparkles className="w-3.5 h-3.5 text-[#C29D59]" />
              <span>A Experiência Recanto</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
              Tudo o que torna o refúgio{" "}
              <span className="italic font-normal text-[#E6C994]">inesquecível.</span>
            </h2>
          </div>

          <Link
            href="/experiencias"
            className="inline-flex items-center gap-2 self-start md:self-end min-h-[44px] px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-[#C29D59] text-[#E6C994] hover:text-[#050B07] border border-[#C29D59]/40 text-xs sm:text-sm font-bold transition-all backdrop-blur-xl group"
          >
            <span>Explorar todas as experiências</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Interactive Category Pills */}
        <div
          role="tablist"
          aria-label="Experiências da pousada"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 sm:mb-8 no-scrollbar"
        >
          {EXPERIENCE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#C29D59] text-[#050B07] border-[#C29D59] shadow-[0_0_24px_rgba(194,157,89,0.4)]"
                    : "bg-[#0A140F]/80 text-zinc-200 border-white/15 hover:border-[#C29D59]/50 hover:text-white backdrop-blur-xl"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#050B07]" : "text-[#C29D59]"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 p-4 sm:p-6 lg:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-[#0A140F]/92 via-[#0A140F]/85 to-[#050B07]/95 border border-[#C29D59]/35 shadow-[0_25px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
          >
            {/* Left: Main Visual + Secondary Inset */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4">
              <div className="sm:col-span-8 relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-auto sm:min-h-[340px] border border-white/15">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B07]/70 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-black/65 border border-[#C29D59]/40 text-[#E6C994] text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                  {active.badge}
                </span>
              </div>

              <div className="hidden sm:block sm:col-span-4 relative rounded-3xl overflow-hidden min-h-[340px] border border-white/15">
                <Image
                  src={active.secondaryImage}
                  alt={active.secondaryAlt}
                  fill
                  className="object-cover"
                  sizes="20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B07]/50 via-transparent to-transparent" />
              </div>
            </div>

            {/* Right: Editorial Copy & Bullets */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5 text-left py-1">
              <div className="space-y-3.5">
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {active.title}{" "}
                  <span className="italic font-normal text-[#E6C994]">{active.highlight}</span>
                </h3>
                <p className="text-zinc-200 text-sm sm:text-[15px] font-light leading-relaxed">
                  {active.description}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-white/10">
                  {active.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                      <span className="w-5 h-5 rounded-full bg-[#1B3B2B] border border-[#C29D59]/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#E6C994]" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/experiencias"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all"
                >
                  <span>Ver galeria completa</span>
                  <ArrowRight className="w-4 h-4 text-[#C29D59]" />
                </Link>
                <Link
                  href="/reservar"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(194,157,89,0.3)]"
                >
                  <span>Consultar datas</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
