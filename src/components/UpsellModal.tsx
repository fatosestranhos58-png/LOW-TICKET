import { useEffect } from 'react';
import { ArrowRight, Check, Gift, Sparkles, X } from 'lucide-react';
import { BONUS_ITEMS } from '../data/salesContent';
import { InstantDeliveryNote } from './InstantDeliveryNote';

interface UpsellModalProps {
  open: boolean;
  onClose: () => void;
  popupCheckoutUrl: string;
  basicCheckoutUrl: string;
}

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function formatBRL(value: number): string {
  return brlFormatter.format(value).replace(/\u00a0/g, ' ');
}

export function UpsellModal({
  open,
  onClose,
  popupCheckoutUrl,
  basicCheckoutUrl,
}: UpsellModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const totalBonusValue = BONUS_ITEMS.reduce(
    (sum, item) => sum + item.referencePrice,
    0,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--cocoa)]/80 p-3.5 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[94vh] w-full max-w-[490px] overflow-y-auto rounded-[20px] border border-[var(--primary)]/70 bg-[var(--card)] shadow-[0_28px_72px_oklch(15%_0.035_49/0.48)]">
        <div className="relative overflow-hidden bg-[var(--cocoa)] px-5 pt-5 pb-4 text-center sm:px-6 sm:pt-5 sm:pb-4">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,oklch(68%_0.11_76/0.26),transparent_68%)]"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar oferta"
            className="absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/85 transition-colors hover:border-[var(--gold-soft)] hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-soft)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-soft)]/45 bg-[var(--primary)]/25 px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[var(--gold-soft)] uppercase shadow-sm">
              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>OFERTA ESPECIAL</span>
            </div>

            <h3
              id="upsell-modal-title"
              className="font-display text-balance mt-2.5 text-[clamp(1.7rem,6.6vw,2.2rem)] leading-[1.05] font-semibold text-white"
            >
              Espere! Que tal levar o{' '}
              <em className="block font-medium italic text-[var(--gold-soft)]">
                Plano Completo?
              </em>
            </h3>

            <p className="mx-auto mt-2 max-w-[360px] text-[12.5px] leading-[1.45] text-white/80 sm:text-[13px]">
              Antes de seguir para o Plano Básico, desbloqueie os{' '}
              <strong className="font-semibold text-[var(--gold-soft)]">
                4 bônus exclusivos
              </strong>{' '}
              junto com as 150 receitas:
            </p>
          </div>
        </div>

        <div className="px-4 pt-3.5 pb-4 sm:px-5 sm:pt-4 sm:pb-4">
          <div className="flex flex-col gap-2">
            {BONUS_ITEMS.map((bonus) => (
              <div
                key={bonus.id}
                className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-gradient-to-r from-[var(--background)] to-[var(--secondary)]/65 p-2 text-left shadow-[0_4px_12px_oklch(25%_0.035_49/0.06)] transition-colors hover:border-[var(--primary)]/50"
              >
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[var(--primary)]/35 bg-[var(--card)] shadow-sm sm:h-12 sm:w-12">
                  <img
                    src={bonus.imageSrc}
                    alt={bonus.title}
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9.5px] font-bold tracking-[0.14em] text-[var(--primary)] uppercase">
                      {bonus.label}
                    </span>
                    <span className="text-[10.5px] text-[var(--muted-foreground)] line-through tabular-nums">
                      {formatBRL(bonus.referencePrice)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] leading-[1.2] font-semibold text-[var(--foreground)] sm:text-[13.5px]">
                    {bonus.title}
                  </p>
                </div>

                <div
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm"
                  aria-label="Incluso"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-[var(--primary)]/35 bg-[var(--secondary)] px-3 py-1.5 text-center text-[12px] text-[var(--foreground)] sm:text-[12.5px]">
            <Gift className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <strong className="tabular-nums font-bold text-[var(--cocoa)]">
                {formatBRL(totalBonusValue)}
              </strong>{' '}
              em bônus para liberar agora!
            </span>
          </div>

          <a
            href={popupCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="cta-gold mt-3 flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-[13px] font-bold tracking-[0.04em] uppercase sm:py-3.5 sm:text-sm"
          >
            <span>Quero liberar os 4 bônus</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <InstantDeliveryNote className="mt-2.5" />

          <div className="mt-2.5 text-center">
            <a
              href={basicCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-block text-[12px] font-medium text-[var(--muted-foreground)] underline underline-offset-4 transition-colors hover:text-[var(--foreground)]"
            >
              Não, obrigado. Quero seguir só com o Plano Básico
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
