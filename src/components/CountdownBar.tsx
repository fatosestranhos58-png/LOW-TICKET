import { formatCountdownLabel, getDaysUntilNextEaster } from '../utils/easter';

export function CountdownBar() {
  const days = getDaysUntilNextEaster();
  const { prefix, highlight, suffix } = formatCountdownLabel(days);

  return (
    <div
      className="countdown-banner w-full py-3 px-4 text-center text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase"
      role="banner"
      aria-label="Contagem regressiva para a Páscoa"
    >
      <p className="m-0 leading-none">
        <span>{prefix} </span>
        <span className="tabular-nums font-bold text-[#7A180E]">{highlight}</span>
        <span> {suffix}</span>
      </p>
    </div>
  );
}
