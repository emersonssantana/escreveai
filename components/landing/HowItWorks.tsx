import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";

const STEPS = [
  {
    title: "Escolha o tipo",
    description:
      "Email, post para LinkedIn, descrição de produto ou bio. Cada formato tem os campos certos.",
  },
  {
    title: "Preencha o contexto",
    description:
      "Diga para quem é, o tom e o que não pode faltar. Quanto mais contexto, melhor o texto.",
  },
  {
    title: "Copie e use",
    description:
      "Receba o texto pronto, revise se quiser e copie com um clique. O histórico guarda os 5 últimos.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-t border-white/5">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Como funciona
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Do contexto ao texto em três passos.
          </h2>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="card relative p-6">
              <span className="font-display text-3xl font-semibold text-emerald-400/30">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-zinc-100">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="card relative mt-12 overflow-hidden p-8 text-center sm:p-10">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_50%_120%,rgba(52,211,153,0.14),transparent)]"
          />
          <div className="relative">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Pronto para sair da tela em branco?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
              Leva menos de um minuto. Sem cadastro, sem cartão, sem
              complicação.
            </p>
            <ButtonLink href="/gerador" size="lg" className="mt-6">
              Gerar meu primeiro texto
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
