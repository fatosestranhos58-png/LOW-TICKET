import { useState } from 'react';
import { Gift } from 'lucide-react';
import { EGG_GALLERY_PHOTOS } from '../data/recipeSamples';

export function EggGallerySection() {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const duplicated = [...EGG_GALLERY_PHOTOS, ...EGG_GALLERY_PHOTOS];

  return (
    <section
      id="modelos"
      className="w-full overflow-x-clip bg-[var(--background)] pt-5 pb-10 sm:pt-6 sm:pb-12"
    >
      <div className="mx-auto flex max-w-[840px] flex-col items-center px-4 text-center sm:px-6">
        <p className="text-[10px] font-semibold tracking-[0.22em] text-[var(--primary)] uppercase sm:text-[11px]">
          INSPIRAÇÃO NA PRÁTICA
        </p>

        <h2 className="font-display mt-3 text-center">
          <span className="block leading-[1.06]">
            <span className="block text-[clamp(1.38rem,5.9vw,1.7rem)] leading-[1.15] font-medium tracking-[0.01em] text-[var(--foreground)]/85 sm:inline sm:text-[clamp(2.15rem,4.4vw,3.15rem)] sm:leading-[1.1] sm:font-semibold sm:tracking-[-0.015em] sm:text-[var(--foreground)]">
              Veja alguns dos
            </span>{' '}
            <span className="mt-0.5 block text-[clamp(2.25rem,10.2vw,2.85rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-[var(--foreground)] sm:mt-0 sm:inline sm:text-[clamp(2.15rem,4.4vw,3.15rem)] sm:leading-[1.1] sm:tracking-[-0.015em]">
              ovos de Páscoa
            </span>
          </span>
          <em className="mt-1.5 block text-[clamp(1.42rem,5.8vw,1.8rem)] leading-[1.15] font-medium italic text-[var(--primary)] sm:mt-1 sm:text-[clamp(1.85rem,3.4vw,2.55rem)]">
            que você vai aprender:
          </em>
        </h2>

        <span
          className="mt-4 h-px w-14 bg-[var(--primary)]/50"
          aria-hidden="true"
        />
      </div>

      <div
        className="marquee-viewport mt-7 w-full py-2 sm:mt-8"
        role="region"
        aria-label="Galeria de ovos de Páscoa deslizando para a esquerda"
        data-marquee-direction="left"
      >
        <div className="marquee-track-eggs-left">
          {duplicated.map((photo, idx) => {
            const isClone = idx >= EGG_GALLERY_PHOTOS.length;
            return (
              <div
                key={`${photo.src}-${idx}`}
                aria-hidden={isClone}
                className="mr-4 w-[220px] shrink-0 sm:mr-5 sm:w-[250px] md:w-[270px]"
              >
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[0_12px_30px_oklch(25%_0.035_49/0.09)] transition-transform duration-200 hover:-translate-y-0.5">
                  {!failedSrcs[photo.src] ? (
                    <img
                      src={photo.src}
                      alt={isClone ? '' : photo.title}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      onError={() =>
                        setFailedSrcs((prev) => ({ ...prev, [photo.src]: true }))
                      }
                      className="block aspect-square w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-square w-full flex-col items-center justify-center bg-[var(--secondary)] p-6 text-center">
                      <Gift
                        className="mb-3 h-7 w-7 text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span className="font-display text-sm font-medium text-[var(--foreground)]">
                        {photo.title}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
