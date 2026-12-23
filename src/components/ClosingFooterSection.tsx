import { ArrowRight } from 'lucide-react';
import { InstantDeliveryNote } from './InstantDeliveryNote';

export function ClosingFooterSection() {
  return (
    <section
      id="contato"
      className="w-full bg-[var(--secondary)] px-6 pt-12 pb-8 sm:pt-14 sm:pb-10"
    >
      <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
        <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--muted-foreground)] uppercase">
          APRENDA. CRIE. ENCANTE.
        </p>

        <h2 className="font-display text-balance mt-4 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-[var(--foreground)]">
          Tem uma Páscoa cheia de{' '}
          <em className="block font-medium italic text-[var(--primary)]">
            possibilidades esperando por você.
          </em>
        </h2>

        <a
          href="#planos"
          className="cta-gold mt-8 inline-flex items-center justify-center gap-2.5 rounded-[4px] px-8 py-3.5 text-sm font-bold whitespace-nowrap"
        >
          <span>Quero escolher meu plano</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        <InstantDeliveryNote className="mt-3" />
      </div>

      <footer className="mx-auto mt-10 flex max-w-[1120px] flex-col items-start justify-between gap-6 border-t border-[var(--border)] pt-7 text-xs text-[var(--muted-foreground)] sm:mt-12 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-[var(--foreground)]">
            150 Receitas de Ovos de Páscoa
          </p>
          <p className="mt-1">Produto digital · Imagens e capas ilustrativas</p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="cursor-not-allowed text-[var(--muted-foreground)]/80"
            >
              Termos de uso
            </button>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="cursor-not-allowed text-[var(--muted-foreground)]/80"
            >
              Política de privacidade
            </button>
            <span className="font-medium text-[var(--foreground)]">Confeiteira Angela R.</span>
          </div>
          <p className="text-[11px]">Canal de contato aguardando confirmação.</p>
        </div>
      </footer>
    </section>
  );
}
