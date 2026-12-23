import { useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import { HERO_BUNDLE_IMAGE } from '../data/salesContent';
import { CountdownBar } from './CountdownBar';
import { InstantDeliveryNote } from './InstantDeliveryNote';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="hero-canvas w-full">
      <CountdownBar />

      <div className="mx-auto flex max-w-[960px] flex-col items-center px-6 pt-7 pb-7 text-center sm:pt-9 sm:pb-9">
        <div className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/85 px-4 py-1.5 text-center text-[10px] sm:text-[11px] font-medium leading-snug tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
            aria-hidden="true"
          />
          <span>DO PRIMEIRO OVO À SUA PRÓXIMA OPORTUNIDADE</span>
        </div>

        <h1 className="font-display text-balance mt-7 mb-5 leading-[1.04] tracking-[-0.01em] text-[var(--foreground)]">
          <span className="block text-[clamp(3.25rem,6vw,4.5rem)] font-medium">
            <span className="tabular-nums text-[var(--primary)]">150</span>{' '}
            <span>Receitas</span>
          </span>
          <em className="mt-1 block text-[clamp(2rem,3.6vw,2.75rem)] font-medium italic leading-[1.12] text-[var(--primary)]">
            <span className="block">Para Fazer Sua Páscoa</span>
            <span className="block">Mais Especial!</span>
          </em>
        </h1>

        <div className="relative my-2 flex w-full max-w-[560px] items-center justify-center sm:my-3">
          {!imageError ? (
            <img
              src={HERO_BUNDLE_IMAGE}
              alt="Coleção de 150 receitas de ovos de Páscoa, bônus e garantia de 7 dias"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-auto w-full max-w-[540px] object-contain drop-shadow-[0_18px_36px_oklch(25%_0.035_49/0.12)]"
            />
          ) : (
            <div className="flex aspect-square w-full max-w-[440px] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--secondary)] to-[var(--card)] p-10 text-center">
              <Gift className="mb-4 h-12 w-12 text-[var(--primary)]" aria-hidden="true" />
              <p className="font-display text-3xl font-semibold text-[var(--foreground)]">
                150 Receitas de Ovos de Páscoa
              </p>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                Coleção digital com 4 bônus exclusivos
              </p>
            </div>
          )}
        </div>

        <p className="mx-auto mt-4 max-w-[600px] text-[15px] leading-[1.7] text-[var(--muted-foreground)] sm:text-[17px]">
          Aprenda a produzir ovos de Páscoa para saborear, presentear ou vender e transforme o
          chocolate em uma oportunidade de renda extra.
        </p>

        <a
          href="#planos"
          className="cta-gold mt-8 inline-flex max-w-full items-center justify-center gap-2.5 rounded-[4px] px-6 py-4 text-center text-[13px] font-bold tracking-[0.04em] sm:px-8 sm:text-sm"
        >
          <span>QUERO AS 150 RECEITAS DE OVO DE PÁSCOA</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        <InstantDeliveryNote className="mt-3" />
      </div>
    </section>
  );
}
