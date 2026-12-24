export function GuaranteeSection() {
  return (
    <section
      id="garantia"
      className="w-full bg-[var(--cocoa)] px-5 py-10 text-[var(--primary-foreground)] sm:px-6 sm:py-12"
    >
      <div className="mx-auto flex max-w-[820px] flex-col items-center justify-center gap-5 text-center md:flex-row md:gap-10 md:text-left">
        <img
          src="/assets/aistudio/GARANTIA_f03d8b4e.png"
          alt="Selo de Garantia de 7 dias"
          referrerPolicy="no-referrer"
          className="h-36 w-36 shrink-0 object-contain drop-shadow-[0_14px_28px_oklch(0%_0_0/0.35)] sm:h-44 sm:w-44"
        />

        <div className="flex flex-col items-center md:items-start">
          <h2 className="font-display text-balance text-center md:text-left">
            <span className="block text-[clamp(2rem,8.4vw,2.9rem)] leading-[1.05] font-semibold tracking-[-0.015em] text-white">
              Experimente com confiança.
            </span>
            <span
              className="mx-auto my-3 block h-px w-12 bg-[var(--gold-soft)]/55 md:mx-0 md:my-3.5"
              aria-hidden="true"
            />
            <em className="tabular-nums block text-[clamp(1.5rem,6.2vw,2.2rem)] leading-[1.15] font-medium italic text-[var(--gold-soft)]">
              Você tem 7 dias de garantia.
            </em>
          </h2>
        </div>
      </div>
    </section>
  );
}
