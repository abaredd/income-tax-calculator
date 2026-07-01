export const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

export const OLD_SLABS = [
  { from: 0, to: 250000, rate: 0, label: '₹0 – ₹2,50,000' },
  { from: 250000, to: 500000, rate: 0.05, label: '₹2,50,001 – ₹5,00,000' },
  { from: 500000, to: 1000000, rate: 0.2, label: '₹5,00,001 – ₹10,00,000' },
  { from: 1000000, to: Infinity, rate: 0.3, label: 'Above ₹10,00,000' },
];

export const NEW_SLABS = [
  { from: 0, to: 400000, rate: 0, label: '₹0 – ₹4,00,000' },
  { from: 400000, to: 800000, rate: 0.05, label: '₹4,00,001 – ₹8,00,000' },
  { from: 800000, to: 1200000, rate: 0.1, label: '₹8,00,001 – ₹12,00,000' },
  { from: 1200000, to: 1600000, rate: 0.15, label: '₹12,00,001 – ₹16,00,000' },
  { from: 1600000, to: 2000000, rate: 0.2, label: '₹16,00,001 – ₹20,00,000' },
  { from: 2000000, to: 2400000, rate: 0.25, label: '₹20,00,001 – ₹24,00,000' },
  { from: 2400000, to: Infinity, rate: 0.3, label: 'Above ₹24,00,000' },
];

export function calcTax(income, slabs) {
  let tax = 0;
  const breakdown = [];
  for (const s of slabs) {
    const upper = Math.min(income, s.to);
    const taxable = Math.max(0, upper - s.from);
    const t = taxable * s.rate;
    breakdown.push({ label: s.label, rate: s.rate, slabValue: taxable, tax: t });
    tax += t;
    if (income <= s.to) break;
  }
  return { grossTax: tax, breakdown };
}

export function calcOldRegime(totalIncome, totalDeductions) {
  const taxableIncome = Math.max(0, totalIncome - totalDeductions);
  const result = calcTax(taxableIncome, OLD_SLABS);

  let rebate = 0;
  if (taxableIncome <= 500000) rebate = Math.min(result.grossTax, 12500);

  const taxAfterRebate = Math.max(0, result.grossTax - rebate);
  const cess = taxAfterRebate * 0.04;

  return {
    ...result,
    taxableIncome,
    rebate,
    taxAfterRebate,
    cess,
    totalTax: taxAfterRebate + cess,
  };
}

export function calcNewRegime(totalIncome) {
  const stdDed = 75000;
  const taxableIncome = Math.max(0, totalIncome - stdDed);
  const result = calcTax(taxableIncome, NEW_SLABS);

  let rebate = 0;
  if (taxableIncome <= 1200000) rebate = Math.min(result.grossTax, 60000);

  const taxAfterRebate = Math.max(0, result.grossTax - rebate);
  const cess = taxAfterRebate * 0.04;

  return {
    ...result,
    stdDed,
    taxableIncome,
    rebate,
    taxAfterRebate,
    cess,
    totalTax: taxAfterRebate + cess,
  };
}

export function calcHRA({ basic, hraReceived, rentPaid, isMetro }) {
  if (!basic || !hraReceived || !rentPaid) return null;
  const cityPct = isMetro ? 0.5 : 0.4;
  const rule1 = hraReceived;
  const rule2 = basic * cityPct;
  const rule3 = Math.max(0, rentPaid - basic * 0.1);
  const exempt = Math.min(rule1, rule2, rule3);
  return { rule1, rule2, rule3, exempt };
}
