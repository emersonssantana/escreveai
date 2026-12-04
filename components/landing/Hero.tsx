import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  CheckIcon,
  SparklesIcon,
} from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(52,211,153,0.18),transparent)]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent)",
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <SparklesIcon className="h-3.5 w-3.5" />
            Gerador de textos com IA
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
            O texto certo,{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">
              no tom certo
            </span>
            , em segundos.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Escolha o tipo de texto, conte o contexto e receba uma versão pronta
            para copiar. Sem tela em branco, sem bloqueio criativo, sem
            cadastro.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/gerador" size="lg">
              Começar agora
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#como-funciona" variant="secondary" size="lg">
              Ver como funciona
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500">
            <li className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
              Grátis para começar
            </li>
            <li className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
              Sem cadastro
            </li>
            <li className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
              Nada é salvo
            </li>
          </ul>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-emerald-400/10 blur-2xl"
          />

          <div className="card overflow-hidden bg-zinc-900/80 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                <span className="ml-2 hidden sm:inline">
                  escreveai.app/gerador
                </span>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                Email profissional
              </span>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-3">
                <MockField label="Para quem" value="Diretora de marketing" />
                <MockField label="Assunto" value="Proposta de parceria" />
              </div>

              <div className="rounded-xl border border-white/10 bg-zinc-950/60 p-4">
                <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                  Resultado
                </p>

                <div className="mt-3 space-y-2.5">
                  <span className="block h-2 w-[92%] rounded-full bg-zinc-700/60" />
                  <span className="block h-2 w-[84%] rounded-full bg-zinc-700/60" />
                  <span className="block h-2 w-[96%] rounded-full bg-zinc-700/60" />
                  <span className="block h-2 w-[70%] rounded-full bg-zinc-700/60" />
                  <span className="block h-2 w-[88%] rounded-full bg-zinc-700/60" />
                  <span className="block h-2 w-[58%] rounded-full bg-zinc-700/60" />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="text-[11px] text-zinc-500">
                    142 palavras
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-2.5 py-1 text-[11px] font-semibold text-zinc-950">
                    <CheckIcon className="h-3 w-3" />
                    Copiado!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MockField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2">
      <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <p className="mt-0.5 truncate text-xs text-zinc-300">{value}</p>
    </div>
  );
}
