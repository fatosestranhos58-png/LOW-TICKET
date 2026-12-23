import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/salesContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="w-full bg-[var(--background)] px-6 py-10 sm:py-12"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div>
          <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--muted-foreground)] uppercase">
            ANTES DE COLOCAR A MÃO NA MASSA
          </p>

          <h2 className="font-display text-balance mt-4 text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[var(--foreground)]">
            Ficou com{' '}
            <em className="block font-medium italic text-[var(--primary)]">
              alguma dúvida?
            </em>
          </h2>

          <p className="mt-4 max-w-[320px] text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
            As respostas para escolher seu plano com mais segurança.
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-[var(--foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--primary)]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-[1.7] text-[var(--muted-foreground)]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
