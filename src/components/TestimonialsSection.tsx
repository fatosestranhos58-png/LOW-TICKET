import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

interface TestimonialImage {
  id: string;
  src: string;
  alt: string;
}

const TESTIMONIAL_IMAGES: TestimonialImage[] = [
  {
    id: 'luciana',
    src: '/assets/aistudio/image_40736752.png',
    alt: 'Depoimento de Luciana M. no WhatsApp sobre o Ovo de Páscoa de Dois Amores',
  },
  {
    id: 'carla',
    src: '/assets/aistudio/image_0de3457a.png',
    alt: 'Depoimento de Carla Souza no WhatsApp sobre o Ovo de Páscoa Trufa Meio Amarga',
  },
  {
    id: 'juliana',
    src: '/assets/aistudio/image_6c98b83f.png',
    alt: 'Depoimento de Juliana R. no WhatsApp sobre o Ovo de Páscoa Morango com Brigadeiro',
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIAL_IMAGES.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="depoimentos"
      className="w-full bg-[var(--background)] px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-[920px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[var(--primary)] uppercase sm:text-[11px]">
            <span>QUEM EXPERIMENTA, RECOMENDA</span>
            <Heart
              className="h-3.5 w-3.5 fill-[var(--rose)] text-[var(--rose)]"
              aria-hidden="true"
            />
          </p>

          <h2 className="font-display text-balance mt-3 text-center">
            <span className="block text-[clamp(2.2rem,8.2vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
              Veja o que estão falando sobre
            </span>
            <em className="mt-1.5 block text-[clamp(1.75rem,6vw,2.9rem)] leading-[1.12] font-medium italic text-[var(--primary)]">
              a Coleção de Páscoa!
            </em>
          </h2>

          <span
            className="mt-4 h-px w-12 bg-[var(--primary)]/45"
            aria-hidden="true"
          />
        </div>

        <div
          className="mt-8 flex items-center justify-center gap-2.5 sm:mt-10 sm:gap-6"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos de clientes"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Ver depoimento anterior"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[0_6px_18px_oklch(25%_0.035_49/0.1)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--secondary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </button>

          <div className="w-full max-w-[275px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[0_18px_42px_oklch(25%_0.035_49/0.14)] sm:max-w-[330px]">
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {TESTIMONIAL_IMAGES.map((item, idx) => (
                <div
                  key={item.id}
                  className="w-full shrink-0"
                  aria-hidden={idx !== activeIndex}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Ver próximo depoimento"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[0_6px_18px_oklch(25%_0.035_49/0.1)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--secondary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Indicadores do carrossel">
          {TESTIMONIAL_IMAGES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ver depoimento ${idx + 1} de ${total}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={`h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] ${
                idx === activeIndex
                  ? 'w-6 bg-[var(--primary)]'
                  : 'w-2 bg-[var(--border)] hover:bg-[var(--primary)]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
