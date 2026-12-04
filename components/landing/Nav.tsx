import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav
          className="hidden items-center gap-8 text-sm text-zinc-400 md:flex"
          aria-label="Principal"
        >
          <a href="#tipos" className="transition hover:text-zinc-100">
            Tipos de texto
          </a>
          <a href="#como-funciona" className="transition hover:text-zinc-100">
            Como funciona
          </a>
        </nav>

        <ButtonLink href="/gerador" size="sm">
          Abrir gerador
        </ButtonLink>
      </div>
    </header>
  );
}
