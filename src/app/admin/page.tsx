"use client";

import { useEffect } from "react";
import { SAAS_ORIGIN } from "@/lib/saas-rooms";

const ADMIN_URL = `${SAAS_ORIGIN}/login`;

export default function AdminRedirectPage() {
  useEffect(() => {
    window.location.replace(ADMIN_URL);
  }, []);

  return (
    <main className="min-h-dvh bg-[#050B07] text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full p-8 rounded-3xl bg-[#0A140F] border border-[#C29D59]/35 text-center space-y-5 shadow-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#E6C994]">
          Pousada Recanto dos Pássaros
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
          Acessando Painel Administrativo
        </h1>
        <p className="text-sm text-zinc-300 font-light">
          Você está sendo redirecionado para o sistema oficial de reservas e gestão da pousada.
        </p>
        <a
          href={ADMIN_URL}
          className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-full bg-[#C29D59] hover:bg-[#D4AF67] text-[#050B07] font-bold text-sm transition-all"
        >
          Entrar no Painel Agora
        </a>
      </div>
    </main>
  );
}
