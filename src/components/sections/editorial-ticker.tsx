"use client";

import React from "react";

const TICKER_ITEMS = [
  "RIO CRISTALINO NO QUINTAL",
  "CAFÉ DA ROÇA INCLUSO",
  "NOTA 9.4 PARA CASAIS",
  "100% PET FRIENDLY VIP",
  "DECK SOLÁRIO & PISCINA NATURAL",
  "SANA · MACAÉ RJ",
];

export function EditorialTicker() {
  return (
    <div
      aria-label="Diferenciais da Pousada Recanto dos Pássaros"
      className="relative z-10 border-y border-white/[0.08] bg-[#050B07]/75 backdrop-blur-md py-3.5 sm:py-4 overflow-hidden select-none"
    >
      <div className="marquee-wrap marquee-mask overflow-hidden">
        <div className="marquee-track items-center">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center shrink-0"
            >
              {TICKER_ITEMS.map((item, idx) => (
                <div key={`${dupIdx}-${idx}`} className="flex items-center shrink-0">
                  <span className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 px-5 sm:px-8 whitespace-nowrap">
                    {item}
                  </span>
                  <span
                    className="w-1 h-1 rounded-full bg-[#C29D59]/70 shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
