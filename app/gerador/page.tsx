import type { Metadata } from "next";
import Link from "next/link";

import GeneratorApp from "@/components/generator/GeneratorApp";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Gerador de textos",
  description:
    "Gere emails profissionais, posts para LinkedIn, descrições de produto e bios com IA. Preencha o contexto e copie o texto pronto.",
};

export default function GeradorPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_70%_50%_at_50%_-20%,rgba(52,211,153,0.12),transparent)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-5 sm:px-6">
        <header className="flex items-center justify-between">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            Voltar ao início
          </Link>
        </header>

        <div className="mt-10 max-w-2xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            O que você precisa escrever hoje?
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Escolha o tipo, preencha o contexto e receba um texto pronto para
            copiar. O histórico desta sessão guarda os 5 últimos resultados.
          </p>
        </div>

        <GeneratorApp />
      </div>
    </div>
  );
}
