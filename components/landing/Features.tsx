import { TypeIcon } from "@/components/ui/TypeIcon";
import { getTextType, TEXT_TYPE_IDS } from "@/lib/text-types";

export function Features() {
  return (
    <section id="tipos" className="border-t border-white/5 bg-zinc-950">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Tipos de texto
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Um formato para cada momento.
          </h2>
          <p className="mt-4 text-zinc-400">
            Da mensagem difícil ao post que precisa performar. Escolha o
            formato, preencha o contexto e a IA cuida da estrutura.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEXT_TYPE_IDS.map((typeId, index) => {
            const type = getTextType(typeId);

            return (
              <article
                key={typeId}
                className="card group relative overflow-hidden p-5 transition hover:border-emerald-400/30 hover:bg-zinc-900"
              >
                <span className="absolute right-4 top-4 text-[11px] font-medium text-zinc-500">
                  0{index + 1}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                  <TypeIcon icon={type.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-100">
                  {type.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {type.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
