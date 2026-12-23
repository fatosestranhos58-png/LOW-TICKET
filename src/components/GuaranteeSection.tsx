export function GuaranteeSection() {
  return (
    <section
      id="garantia"
      className="w-full bg-[var(--cocoa)] px-6 py-10 text-[var(--primary-foreground)] sm:py-12"
    >
      <div className="mx-auto flex max-w-[820px] flex-col items-center justify-center gap-6 text-center md:flex-row md:gap-10 md:text-left">
        <img
          src="/assets/aistudio/GARANTIA_f03d8b4e.png"
          alt="Selo de Garantia de 7 dias"
          referrerPolicy="no-referrer"
          className="h-40 w-40 shrink-0 object-contain drop-shadow-[0_14px_28px_oklch(0%_0_0/0.35)] sm:h-44 sm:w-44"
        />

        <h2 className="font-display text-balance text-[clamp(1.85rem,3.4vw,2.65rem)] font-medium leading-[1.15] text-white">
          Experimente com confiança.{' '}
          <em className="block font-medium italic text-[var(--gold-soft)] md:inline">
            Você tem 7 dias de garantia.
          </em>
        </h2>
      </div>
    </section>
  );
}
