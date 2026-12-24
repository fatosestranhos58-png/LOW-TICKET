import { useEffect } from 'react';
import { ArrowRight, Check, Sparkles, X } from 'lucide-react';
import { BONUS_ITEMS } from '../data/salesContent';
import { InstantDeliveryNote } from './InstantDeliveryNote';

interface UpsellModalProps {
  open: boolean;
  onClose: () => void;
  popupCheckoutUrl: string;
  basicCheckoutUrl: string;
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--cocoa)]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[460px] rounded-2xl border border-[var(--primary)] bg-[var(--card)] p-6 text-center shadow-[0_24px_60px_oklch(20%_0.035_49/0.35)] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar oferta"
          className="absolute top-3.5 right-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[var(--primary-foreground)] uppercase shadow-sm">
          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>OFERTA ESPECIAL</span>
        </div>

        <h3
          id="upsell-modal-title"
          className="font-display text-balance mt-4 text-[clamp(1.85rem,7vw,2.35rem)] leading-[1.08] font-semibold text-[var(--foreground)]"
        >
          Espere! Que tal levar o{' '}
          <em className="block font-medium italic text-[var(--primary)]">
            Plano Completo?
          </em>
        </h3>

        <p className="mx-auto mt-3 max-w-[380px] text-[14px] leading-[1.6] text-[var(--muted-foreground)]">
          Antes de seguir para o Plano Básico, você pode desbloquear os 4 bônus
          exclusivos junto com as 150 receitas com uma condição especial.
        </p>

        <ul className="mt-5 flex flex-col gap-2 rounded-xl border border-[var(--border)] bg-[var(--secondary)]/65 p-4 text-left text-[13.5px] text-[var(--foreground)]">
          {BONUS_ITEMS.map((bonus) => (
            <li key={bonus.id} className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                strokeWidth={2.4}
                aria-hidden="true"
              />
              <span>{bonus.title}</span>
            </li>
          ))}
        </ul>

        <a
          href={popupCheckoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="cta-gold mt-6 flex w-full items-center justify-center gap-2 rounded-[4px] px-5 py-3.5 text-[13px] font-bold tracking-[0.04em] uppercase sm:text-sm"
        >
          <span>Quero liberar os 4 bônus</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        <InstantDeliveryNote className="mt-3" />

        <a
          href={basicCheckoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="mt-4 inline-block text-[12.5px] font-medium text-[var(--muted-foreground)] underline underline-offset-4 transition-colors hover:text-[var(--foreground)]"
        >
          Não, obrigado. Quero seguir só com o Plano Básico
        </a>
      </div>
    </div>
  );
}
