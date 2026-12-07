export interface SipResult {
  invested: number;
  returns: number;
  total: number;
  investedPct: number;
  returnsPct: number;
}

export interface LumpSumResult {
  principal: number;
  returns: number;
  total: number;
  multiplier: string;
}

export interface GoalResult {
  target: number;
  monthlyRequired: number;
  totalInvested: number;
  estimatedGain: number;
}

export function calculateSip(monthly: number, annualRatePct: number, years: number): SipResult {
  const months = Math.max(1, Math.round(years * 12));
  const r = annualRatePct / 100 / 12;
  const invested = monthly * months;
  const total =
    r > 0
      ? monthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r)
      : invested;
  const returns = Math.max(0, total - invested);
  const investedPct = total > 0 ? Math.round((invested / total) * 100) : 100;
  return {
    invested,
    returns,
    total,
    investedPct,
    returnsPct: 100 - investedPct,
  };
}

export function calculateLumpSum(principal: number, annualRatePct: number, years: number): LumpSumResult {
  const total = principal * Math.pow(1 + annualRatePct / 100, years);
  const returns = Math.max(0, total - principal);
  const multiplier = principal > 0 ? (total / principal).toFixed(1) : "1.0";
  return { principal, returns, total, multiplier };
}

export function calculateGoalSip(target: number, annualRatePct: number, years: number): GoalResult {
  const months = Math.max(1, Math.round(years * 12));
  const r = annualRatePct / 100 / 12;
  const monthlyRequired =
    r > 0
      ? (target * r) / ((Math.pow(1 + r, months) - 1) * (1 + r))
      : target / months;
  const totalInvested = monthlyRequired * months;
  const estimatedGain = Math.max(0, target - totalInvested);
  return { target, monthlyRequired, totalInvested, estimatedGain };
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
