// SIP calculations

export interface SIPDataPoint {
  year: number;
  invested: number;
  wealth: number;
}

export interface SIPResult {
  totalInvested: number;
  estimatedReturns: number;
  maturityValue: number;
  chartData: SIPDataPoint[];
}

export function calculateSIP(
  monthlyInvestment: number,
  expectedReturnRate: number, // annual percentage
  durationYears: number,
  stepUpRate: number // annual percentage
): SIPResult {
  let totalInvested = 0;
  let maturityValue = 0;
  let currentMonthlyInvestment = monthlyInvestment;
  const chartData: SIPDataPoint[] = [];

  const monthlyReturnRate = expectedReturnRate / 12 / 100;

  for (let year = 1; year <= durationYears; year++) {
    for (let month = 1; month <= 12; month++) {
      totalInvested += currentMonthlyInvestment;
      maturityValue = (maturityValue + currentMonthlyInvestment) * (1 + monthlyReturnRate);
    }

    chartData.push({
      year,
      invested: Math.round(totalInvested),
      wealth: Math.round(maturityValue)
    });

    // Apply step-up at the end of the year
    currentMonthlyInvestment = currentMonthlyInvestment * (1 + (stepUpRate / 100));
  }

  return {
    totalInvested: Math.round(totalInvested),
    estimatedReturns: Math.round(maturityValue - totalInvested),
    maturityValue: Math.round(maturityValue),
    chartData
  };
}

export function formatINR(value: number): string {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}
