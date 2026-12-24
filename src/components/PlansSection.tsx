import { Fragment, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUp,
  Check,
  Sparkles,
  X,
} from 'lucide-react';
import { PLANS, POPUP_CHECKOUT_URL } from '../data/salesContent';
import { formatBRLParts } from '../utils/easter';
import { InstantDeliveryNote } from './InstantDeliveryNote';
import { UpsellModal } from './UpsellModal';

export function PlansSection() {
  const [showUpsell, setShowUpsell] = useState(false);
  const basicPlan = PLANS.find((plan) => plan.id === 'basico');
  return (
    <section
      id="planos"
      className="w-full bg-[var(--card)] px-6 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[920px]">
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[var(--foreground)]">
            Sua próxima Páscoa{' '}
            <em className="block font-medium italic text-[var(--primary)]">
              começa com uma escolha.
            </em>
          </h2>
        </div>

        <div className="mx-auto mt-9 grid max-w-[540px] grid-cols-1 gap-8 sm:mt-10 sm:gap-9">
          {PLANS.map((plan) => {
            const { integer, decimals } = formatBRLParts(plan.price);
            return (
              <Fragment key={plan.id}>
                {plan.id === 'basico' && (
                  <div className="flex flex-col items-center rounded-2xl border border-[var(--primary)]/35 bg-[var(--secondary)] px-6 py-5 text-center shadow-[0_10px_24px_oklch(25%_0.035_49/0.06)] sm:py-6">
                    <p className="text-balance max-w-[300px] text-[15px] font-bold leading-snug text-[var(--foreground)] sm:max-w-none sm:text-[17px]">
                      <AlertTriangle
                        className="mr-1.5 inline-block h-[18px] w-[18px] -translate-y-[1px] fill-[#FACC15] text-[#4A2E14]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      92% das clientes preferem liberar os bônus acima:
                    </p>

                    <a
                      href="#plano-completo"
                      aria-label="Voltar ao Plano Completo com os bônus"
                      className="animate-bounce-up mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-[0_8px_18px_oklch(55%_0.095_72/0.3)] transition-colors hover:bg-[var(--cocoa)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
                    >
                      <ArrowUp className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                    </a>
                  </div>
                )}

                <article
                  id={plan.featured ? 'plano-completo' : undefined}
                  className={`relative flex flex-col rounded-[14px] p-8 sm:p-10 ${
                    plan.featured ? 'plan-card-featured' : 'plan-card-basic'
                  }`}
                >
                {plan.topBadge && (
                  <div className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-1 text-[10px] font-bold tracking-[0.12em] whitespace-nowrap text-[var(--primary-foreground)] uppercase shadow-sm">
                    <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{plan.topBadge}</span>
                  </div>
                )}

                <h3 className="font-display text-[34px] leading-[1.1] font-semibold text-[var(--foreground)]">
                  {plan.title}
                </h3>

                {plan.imageSrc && (
                  <div className="mx-auto mt-5 flex w-full max-w-[290px] justify-center sm:max-w-[330px]">
                    <img
                      src={plan.imageSrc}
                      alt="Coleção de 150 receitas de ovos de Páscoa com os 4 bônus exclusivos e garantia de 7 dias"
                      referrerPolicy="no-referrer"
                      className="block h-auto w-full object-contain drop-shadow-[0_14px_26px_oklch(25%_0.035_49/0.16)]"
                    />
                  </div>
                )}

                <div className="mt-5 flex items-baseline gap-1 text-[var(--foreground)]">
                  <span className="text-sm font-medium text-[var(--muted-foreground)]">R$</span>
                  <span className="font-display tabular-nums text-[58px] leading-none font-semibold">
                    {integer}
                  </span>
                  <span className="font-display tabular-nums text-2xl font-medium text-[var(--primary)]">
                    {decimals}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[var(--muted-foreground)]">{plan.summary}</p>

                <div className="my-6 h-px w-full bg-[var(--border)]" aria-hidden="true" />

                <ul className="mb-8 flex flex-1 flex-col gap-3 text-sm text-[var(--foreground)]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {plan.excludedFeatures?.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[var(--muted-foreground)]/65"
                    >
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted-foreground)]/55"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  {plan.featured ? (
                    <a
                      href={plan.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-gold flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 text-sm font-bold whitespace-nowrap"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowUpsell(true)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[var(--primary)] bg-transparent px-6 py-3.5 text-sm font-bold whitespace-nowrap text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}

                  <InstantDeliveryNote className="mt-3" />
                </div>
                </article>
              </Fragment>
            );
          })}
        </div>
      </div>

      {basicPlan && (
        <UpsellModal
          open={showUpsell}
          onClose={() => setShowUpsell(false)}
          popupCheckoutUrl={POPUP_CHECKOUT_URL}
          basicCheckoutUrl={basicPlan.checkoutUrl}
        />
      )}
    </section>
  );
}
