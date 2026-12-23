export function getEasterDate(year: number): Date {
  // Anonymous Gregorian algorithm (Meeus/Jones/Butcher)
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = March, 4 = April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

export function getDaysUntilNextEaster(referenceDate: Date = new Date()): number {
  const todayUtc = Date.UTC(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const year = referenceDate.getFullYear();
  let easter = getEasterDate(year).getTime();

  if (easter < todayUtc) {
    easter = getEasterDate(year + 1).getTime();
  }

  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((easter - todayUtc) / msPerDay);
}

export function formatCountdownLabel(days: number): {
  prefix: string;
  highlight: string;
  suffix: string;
} {
  if (days <= 0) {
    return {
      prefix: 'A',
      highlight: 'PÁSCOA',
      suffix: 'É HOJE!',
    };
  }
  if (days === 1) {
    return {
      prefix: 'FALTA',
      highlight: '1 DIA',
      suffix: 'PARA A PÁSCOA!',
    };
  }
  return {
    prefix: 'FALTAM',
    highlight: `${days} DIAS`,
    suffix: 'PARA A PÁSCOA!',
  };
}

export function formatBRLParts(amount: number): { integer: string; decimals: string } {
  const fixed = Math.max(0, amount).toFixed(2);
  const [intPart, decPart] = fixed.split('.');
  return {
    integer: intPart,
    decimals: `,${decPart}`,
  };
}
