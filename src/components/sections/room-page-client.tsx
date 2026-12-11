"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Shield,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { findRoomBySlug, slugifyRoomName, type Room } from "@/data/rooms";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function RoomPageClient({
  slug,
  fallbackRoom,
}: {
  slug: string;
  fallbackRoom: Room;
}) {
  const { rooms, openBooking } = useBooking();
  const room = findRoomBySlug(rooms, slug) || fallbackRoom;
  const otherRooms = rooms.filter((r) => r.id !== room.id).slice(0, 3);
  const [imgIndex, setImgIndex] = useState(0);

  const safeIndex = imgIndex < room.images.length ? imgIndex : 0;
  const whatsappUrl = `https://wa.me/5522981054265?text=${encodeURIComponent(
    `Olá! Gostaria de consultar disponibilidade para ${room.name} na Pousada Recanto dos Pássaros.`
  )}`;

  const prevImage = () =>
    setImgIndex((prev) => (prev === 0 ? room.images.length - 1 : prev - 1));
  const nextImage = () =>
    setImgIndex((prev) => (prev === room.images.length - 1 ? 0 : prev + 1));

  return (
    <section className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/#chales"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-300 hover:text-[#E6C994] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C29D59]" />
            <span>Voltar para todos os chalés</span>
          </Link>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-[#C29D59]/35 text-[#E6C994] text-[11px] font-bold uppercase tracking-wider">
            {room.typeName}
          </span>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border border-[#C29D59]/35 bg-[#0A140F] shadow-[0_25px_60px_rgba(0,0,0,0.65)]">
              <Image
                src={room.images[safeIndex] || "/recanto/hero-pousada-real.jpg"}
                alt={`${room.name} - foto ${safeIndex + 1}`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B07]/60 via-transparent to-transparent pointer-events-none" />

              {room.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center backdrop-blur-md cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center backdrop-blur-md cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-black/65 border border-white/15 text-xs font-semibold text-white backdrop-blur-md">
                    {safeIndex + 1} / {room.images.length}
                  </span>
                </>
              )}
            </div>

            {room.images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {room.images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setImgIndex(i)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      i === safeIndex
                        ? "border-[#C29D59] opacity-100"
                        : "border-white/10 opacity-60 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${room.name} miniatura ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info & Direct Booking Card */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-[2rem] bg-gradient-to-b from-[#0A140F]/95 to-[#050B07]/95 border border-[#C29D59]/35 shadow-[0_25px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl space-y-6">
            <div className="space-y-2.5">
              {room.badge && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B3B2B] border border-[#C29D59]/40 text-[#E6C994] text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-[#C29D59]" />
                  {room.badge}
                </span>
              )}
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                {room.name}
              </h1>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-300">
                <Users className="w-4 h-4 text-[#C29D59]" />
                <span>Até {room.capacity} hóspedes • Café da manhã incluso • Pet Friendly</span>
              </div>
            </div>

            <p className="text-zinc-200 text-sm sm:text-[15px] font-light leading-relaxed">
              {room.description ||
                "Acomodação privativa com varanda e rede, ar-condicionado, TV, frigobar, café colonial artesanal incluso e acesso ao rio cristalino dentro da pousada."}
            </p>

            {/* Live Price Box */}
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#C29D59]/30 space-y-1">
              <span className="text-[10px] text-[#E6C994] uppercase tracking-wider font-bold block">
                {room.quote?.activePackageName
                  ? `Pacote ${room.quote.activePackageName}`
                  : room.quote?.hasWeekendPricing && room.quote?.touchesWeekend
                    ? "Tarifa Fim de Semana"
                    : room.quote
                      ? "Tarifa p/ suas datas"
                      : "Tarifa Direta Oficial (a partir de)"}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm text-[#E6C994] font-bold">R$</span>
                <span className="text-3xl font-extrabold text-white tracking-tight">
                  {room.price.toLocaleString("pt-BR")}
                </span>
                <span className="text-xs text-zinc-400">/noite</span>
              </div>
              {room.quote && (
                <p className="text-xs text-[#E6C994] font-medium">
                  Total ({room.quote.nights}{" "}
                  {room.quote.nights === 1 ? "noite" : "noites"}): R${" "}
                  {room.quote.totalAmount.toLocaleString("pt-BR")}
                </p>
              )}
            </div>

            {/* CTAs */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => openBooking(room.id, room.name)}
                className="w-full min-h-[50px] px-6 py-3.5 rounded-xl bg-[#C29D59] hover:bg-[#D4AF67] active:scale-[0.98] text-[#050B07] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(194,157,89,0.4)] transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#050B07]" />
                <span>Reservar este Chalé Agora</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(37,211,102,0.35)] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Tirar dúvidas sobre este chalé no WhatsApp</span>
              </a>
            </div>

            {/* Amenities */}
            {room.features.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#E6C994]">
                  O que inclui
                </h2>
                <ul className="space-y-2">
                  {room.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200"
                    >
                      <Check className="w-4 h-4 text-[#C29D59] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2.5 text-xs text-zinc-300">
              <Shield className="w-4 h-4 text-[#C29D59] shrink-0 mt-0.5" />
              <span>
                Reserva direta oficial sem taxas de intermediários, com café colonial incluso e confirmação imediata.
              </span>
            </div>
          </div>
        </div>

        {/* Other Rooms */}
        {otherRooms.length > 0 && (
          <div className="pt-8 border-t border-white/10 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Outras acomodações do refúgio
              </h2>
              <Link
                href="/#chales"
                className="text-xs sm:text-sm font-semibold text-[#E6C994] hover:underline inline-flex items-center gap-1"
              >
                <span>Ver todas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherRooms.map((item) => (
                <Link
                  key={item.id}
                  href={`/chales/${slugifyRoomName(item.name)}`}
                  className="group p-4 rounded-2xl bg-[#0A140F]/85 border border-white/10 hover:border-[#C29D59]/50 transition-all space-y-3"
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                    <Image
                      src={item.images[0] || "/recanto/hero-pousada-real.jpg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-white group-hover:text-[#E6C994] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Até {item.capacity} hóspedes • R$ {item.price.toLocaleString("pt-BR")}/noite
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
