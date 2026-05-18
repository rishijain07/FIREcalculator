export interface EMIDataPoint {
  month: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface EMIResult {
  monthlyEMI: number;
  totalInterest: number;
  totalPayment: number;
  schedule: EMIDataPoint[];
}

export function calculateEMI(
  principal: number,
  annualInterestRate: number,
  tenureYears: number
): EMIResult {
  const r = annualInterestRate / 12 / 100;
  const n = tenureYears * 12;

  if (n === 0 || principal === 0) {
    return { monthlyEMI: 0, totalInterest: 0, totalPayment: 0, schedule: [] };
  }

  // EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  let balance = principal;
  let totalInterest = 0;
  const schedule: EMIDataPoint[] = [];

  // Generate an annual schedule to keep the chart smaller, or a sampled schedule
  for (let i = 1; i <= n; i++) {
    const interestForMonth = balance * r;
    const principalForMonth = emi - interestForMonth;

    totalInterest += interestForMonth;
    balance -= principalForMonth;

    if (balance < 0) balance = 0;

    // We'll store data points yearly for the chart to not overload it, or every month if n is small
    if (i % 12 === 0 || i === n) {
      schedule.push({
        month: i,
        principal: principalForMonth,
        interest: interestForMonth,
        balance: Math.max(0, Math.round(balance))
      });
    }
  }

  return {
    monthlyEMI: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(principal + totalInterest),
    schedule
  };
}