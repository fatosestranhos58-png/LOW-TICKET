import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  RECIPE_SAMPLES_ROW_BOTTOM,
  RECIPE_SAMPLES_ROW_TOP,
  type RecipeSample,
} from '../data/recipeSamples';
import { InstantDeliveryNote } from './InstantDeliveryNote';

interface MarqueeRowProps {
  items: RecipeSample[];
  direction: 'left' | 'right';
  label: string;
}

function MarqueeRow({ items, direction, label }: MarqueeRowProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const duplicated = [...items, ...items];

  return (
    <div
      className="marquee-viewport w-full py-2"
      role="region"
      aria-label={label}
      data-marquee-direction={direction}
    >
      <div
        className={
          direction === 'left' ? 'marquee-track-left' : 'marquee-track-right'
        }
      >
        {duplicated.map((item, idx) => {
          const isClone = idx >= items.length;
          return (
            <div
              key={`${item.src}-${idx}`}
              aria-hidden={isClone}
              className="mr-5 w-[210px] shrink-0 sm:mr-6 sm:w-[240px] md:w-[260px]"
            >
              <div className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--background)] shadow-[0_10px_28px_oklch(25%_0.035_49/0.09)] transition-transform duration-200 hover:-translate-y-0.5">
                {!failedSrcs[item.src] ? (
                  <img
                    src={item.src}
                    alt={isClone ? '' : item.title}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    onError={() =>
                      setFailedSrcs((prev) => ({ ...prev, [item.src]: true }))
                    }
                    className="block aspect-[2/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[2/3] w-full flex-col items-center justify-center bg-[var(--secondary)] p-6 text-center">
                    <BookOpen
                      className="mb-3 h-7 w-7 text-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <span className="font-display text-base font-medium text-[var(--foreground)]">
                      {item.title}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ContentSection() {
  return (
    <section
      id="conteudo"
      className="w-full overflow-x-clip bg-[var(--card)] pt-10 pb-5 sm:pt-12 sm:pb-6"
    >
      <div className="mx-auto flex max-w-[760px] flex-col items-center px-5 text-center sm:px-6">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--primary)] uppercase sm:text-[11px]">
          O QUE VOCÊ VAI RECEBER
        </p>

        <h2 className="font-display text-balance mt-3 text-center">
          <span className="block text-[clamp(1.95rem,7.2vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
            Um universo de chocolate.
          </span>
          <em className="mt-1 block text-[clamp(1.5rem,5.5vw,2.6rem)] leading-[1.15] font-medium italic text-[var(--primary)]">
            <span className="tabular-nums">150</span> possibilidades para criar.
          </em>
        </h2>

        <span
          className="mt-4 h-px w-12 bg-[var(--primary)]/45"
          aria-hidden="true"
        />
      </div>

      <div className="mt-7 flex w-full flex-col gap-4 sm:mt-8 sm:gap-5">
        <MarqueeRow
          items={RECIPE_SAMPLES_ROW_TOP}
          direction="left"
          label="Amostras de receitas deslizando para a esquerda"
        />
        <MarqueeRow
          items={RECIPE_SAMPLES_ROW_BOTTOM}
          direction="right"
          label="Amostras de receitas deslizando para a direita"
        />
      </div>

      <div className="mt-8 flex flex-col items-center px-5 sm:mt-9">
        <a
          href="#planos"
          className="cta-gold inline-flex max-w-full items-center justify-center gap-2.5 rounded-[4px] px-6 py-4 text-center text-[13px] font-bold tracking-[0.04em] sm:px-8 sm:text-sm"
        >
          <span>QUERO GARANTIR MINHAS RECEITAS</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        <InstantDeliveryNote className="mt-3" />
      </div>
    </section>
  );
}
