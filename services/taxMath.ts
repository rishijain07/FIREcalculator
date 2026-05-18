export interface TaxInputs {
  salary: number;
  hra: number;
  sec80c: number; // Max 1.5L
  sec80d: number; // Health Insurance
  nps: number; // 80CCD(1B) Max 50k
  otherDeductions: number;
}

export interface RegimeResult {
  taxableIncome: number;
  baseTax: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
}

export interface TaxResult {
  oldRegime: RegimeResult;
  newRegime: RegimeResult;
  recommended: 'OLD' | 'NEW';
  savings: number;
}

export function calculateIncomeTax(inputs: TaxInputs): TaxResult {
  // --- OLD REGIME ---
  const standardDeductionOld = 50000;
  const oldDeductions = Math.min(inputs.sec80c, 150000) +
                        inputs.hra +
                        inputs.sec80d +
                        Math.min(inputs.nps, 50000) +
                        inputs.otherDeductions +
                        standardDeductionOld;

  let oldTaxable = inputs.salary - oldDeductions;
  if (oldTaxable < 0) oldTaxable = 0;

  let oldBaseTax = 0;
  if (oldTaxable <= 250000) {
    oldBaseTax = 0;
  } else if (oldTaxable <= 500000) {
    oldBaseTax = (oldTaxable - 250000) * 0.05;
  } else if (oldTaxable <= 1000000) {
    oldBaseTax = 12500 + (oldTaxable - 500000) * 0.20;
  } else {
    oldBaseTax = 112500 + (oldTaxable - 1000000) * 0.30;
  }

  // Rebate under 87A for Old Regime (Up to 5 Lakhs)
  if (oldTaxable <= 500000) {
    oldBaseTax = Math.max(0, oldBaseTax - 12500);
  }

  const oldCess = oldBaseTax * 0.04;
  const oldTotalTax = oldBaseTax + oldCess;

  // --- NEW REGIME (FY 2024-25 / 2026-27 structure) ---
  const standardDeductionNew = 75000; // Increased standard deduction under new regime recent budgets
  let newTaxable = inputs.salary - standardDeductionNew;
  if (newTaxable < 0) newTaxable = 0;

  let newBaseTax = 0;
  if (newTaxable <= 300000) {
    newBaseTax = 0;
  } else if (newTaxable <= 700000) {
    newBaseTax = (newTaxable - 300000) * 0.05;
  } else if (newTaxable <= 1000000) {
    newBaseTax = 20000 + (newTaxable - 700000) * 0.10;
  } else if (newTaxable <= 1200000) {
    newBaseTax = 50000 + (newTaxable - 1000000) * 0.15;
  } else if (newTaxable <= 1500000) {
    newBaseTax = 80000 + (newTaxable - 1200000) * 0.20;
  } else {
    newBaseTax = 140000 + (newTaxable - 1500000) * 0.30;
  }

  // Rebate under 87A for New Regime (Up to 7 Lakhs)
  if (newTaxable <= 700000) {
    newBaseTax = 0; // Marginal relief not fully coded for brevity, zeroed if <= 7L
  }

  const newCess = newBaseTax * 0.04;
  const newTotalTax = newBaseTax + newCess;

  const recommended = newTotalTax <= oldTotalTax ? 'NEW' : 'OLD';
  const savings = Math.abs(oldTotalTax - newTotalTax);

  return {
    oldRegime: {
      taxableIncome: oldTaxable,
      baseTax: oldBaseTax,
      cess: oldCess,
      totalTax: oldTotalTax,
      effectiveRate: inputs.salary > 0 ? (oldTotalTax / inputs.salary) * 100 : 0
    },
    newRegime: {
      taxableIncome: newTaxable,
      baseTax: newBaseTax,
      cess: newCess,
      totalTax: newTotalTax,
      effectiveRate: inputs.salary > 0 ? (newTotalTax / inputs.salary) * 100 : 0
    },
    recommended,
    savings
  };
}