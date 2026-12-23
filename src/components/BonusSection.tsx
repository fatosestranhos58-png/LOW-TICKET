import { useState } from 'react';
import { ArrowRight, BookOpen, Calculator, Check, Gift, Megaphone } from 'lucide-react';
import { BONUS_ITEMS, type BonusItem } from '../data/salesContent';
import { InstantDeliveryNote } from './InstantDeliveryNote';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function formatBRL(value: number): string {
  return brlFormatter.format(value).replace(/\u00a0/g, ' ');
}

function BonusIcon({ icon }: { icon: BonusItem['icon'] }) {
  const cls = 'h-4 w-4 shrink-0 text-[var(--primary)]';
  switch (icon) {
    case 'calculator':
      return <Calculator className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'catalog':
      return <BookOpen className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'gift':
      return <Gift className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function BonusSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const totalBonusReference = BONUS_ITEMS.reduce((sum, item) => sum + item.referencePrice, 0);

  return (
    <section
      id="bonus"
      className="w-full bg-[var(--secondary)] px-5 py-10 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--primary)] uppercase sm:text-[11px]">
            VÁ ALÉM DAS RECEITAS
          </p>

          <h2 className="font-display text-balance mt-3 text-center">
            <span className="block text-[clamp(2rem,7.6vw,3.4rem)] leading-[1.08] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
              Quatro bônus.
            </span>
            <em className="mt-1 block text-[clamp(1.5rem,5.5vw,2.65rem)] leading-[1.15] font-medium italic text-[var(--primary)]">
              Uma Páscoa mais preparada.
            </em>
          </h2>

          <span
            className="mt-4 h-px w-12 bg-[var(--primary)]/45"
            aria-hidden="true"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {BONUS_ITEMS.map((bonus) => (
            <article
              key={bonus.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[0_14px_34px_oklch(25%_0.035_49/0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--primary)]/45 hover:shadow-[0_18px_40px_oklch(25%_0.035_49/0.12)]"
            >
              <div className="w-full overflow-hidden border-b border-[var(--border)]/70 bg-[var(--background)]">
                {!failedImages[bonus.id] ? (
                  <img
                    src={bonus.imageSrc}
                    alt={`${bonus.label}: ${bonus.title}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [bonus.id]: true }))
                    }
                    className="block aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center bg-[var(--cocoa)] p-6 text-center text-white">
                    <Gift className="mb-3 h-7 w-7 text-[var(--gold-soft)]" aria-hidden="true" />
                    <span className="font-display text-base font-medium">{bonus.title}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                  <BonusIcon icon={bonus.icon} />
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                    {bonus.label}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-[22px] leading-[1.18] font-semibold text-[var(--foreground)]">
                  {bonus.title}
                </h3>

                <p className="mt-2 text-[14px] leading-[1.58] text-[var(--muted-foreground)]">
                  {bonus.description}
                </p>

                <div className="mt-auto pt-4">
                  <div className="flex flex-col gap-1 border-t border-[var(--border)]/80 pt-3.5">
                    <span className="text-[12px] text-[var(--muted-foreground)]">
                      Valor:{' '}
                      <span className="tabular-nums font-medium text-[var(--foreground)]/70 line-through">
                        {formatBRL(bonus.referencePrice)}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.02em] text-[var(--primary)]">
                      <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      Incluso no Plano Completo
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[var(--primary)]/35 bg-[var(--cocoa)] px-5 py-8 text-center text-[var(--primary-foreground)] shadow-[0_22px_50px_oklch(20%_0.035_49/0.22)] sm:mt-10 sm:px-10 sm:py-10">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,oklch(62%_0.104_74/0.18),transparent_62%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--gold-soft)] uppercase sm:text-[12px]">
              OLHA TUDO O QUE VOCÊ VAI RECEBER!
            </p>

            <h3 className="font-display tabular-nums text-balance mt-3 text-[clamp(1.7rem,5.4vw,2.55rem)] leading-[1.12] font-semibold text-white">
              150 Receitas de Ovos de Páscoa + 4 Bônus Exclusivos.
            </h3>

            <p className="mt-4 text-[14px] text-white/80 sm:text-[16px]">
              Valor dos bônus:{' '}
              <span className="tabular-nums font-semibold text-white/75 line-through decoration-[var(--gold-soft)]/80 decoration-2">
                {formatBRL(totalBonusReference)}
              </span>
            </p>

            <span
              className="my-5 h-px w-16 bg-[var(--gold-soft)]/45"
              aria-hidden="true"
            />

            <p className="text-[12px] font-semibold tracking-[0.12em] text-[var(--gold-soft)] uppercase sm:text-[13px]">
              MAS HOJE VOCÊ RECEBE TUDO ISSO NO PLANO COMPLETO POR APENAS
            </p>

            <p className="font-display tabular-nums mt-1.5 text-[clamp(2.8rem,9vw,4rem)] leading-none font-semibold tracking-[-0.02em] text-white">
              R$ 29,90<span className="text-[var(--gold-soft)]">!</span>
            </p>

            <a
              href="#planos"
              className="cta-gold mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-[13px] font-semibold tracking-[0.06em] uppercase focus-visible:outline-[var(--gold-soft)] sm:w-auto sm:px-9 sm:text-[14px]"
            >
              <span>QUERO MEU PLANO COMPLETO</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <InstantDeliveryNote tone="light" className="mt-3.5" />
          </div>
        </div>
      </div>
    </section>
  );
}
