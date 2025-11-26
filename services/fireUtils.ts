import { FireInputs, CalculationResult, ChartDataPoint } from '../types';

export const calculateFireMetrics = (inputs: FireInputs): CalculationResult => {
  const {
    annualExpenses,
    currentCorpus,
    annualInvestment,
    withdrawalRate,
    expectedRoi,
    inflation,
    currentAge,
    longevityAge,
  } = inputs;

  // 1. Simple FIRE Number
  // Rule of thumb: Expenses / (Withdrawal Rate / 100)
  const swrDecimal = withdrawalRate / 100;
  const simpleFireNumber = annualExpenses / swrDecimal;

  // 2. Real Life Adjusted Range
  const roiDecimal = expectedRoi / 100;
  const inflationDecimal = inflation / 100;
  
  // Real Rate of Return = (1 + nominal) / (1 + inflation) - 1
  const realRate = (1 + roiDecimal) / (1 + inflationDecimal) - 1;

  const adjustedFireLower = simpleFireNumber; 
  const adjustedFireUpper = simpleFireNumber * 1.25; // 25% buffer for "Real Life" shocks

  // 3. Time to Reach calculation
  const targetCorpus = adjustedFireUpper;
  const maxYears = longevityAge - currentAge;

  let calculatedYears = 0;
  let simCorpus = currentCorpus;
  let isAchievable = false;

  // Simulation to find years to reach
  while (calculatedYears < maxYears + 5) {
    if (simCorpus >= targetCorpus) {
      isAchievable = true;
      break;
    }
    // End of year growth
    simCorpus = simCorpus * (1 + roiDecimal) + annualInvestment;
    calculatedYears++;
  }
  
  // 4. Generate Chart Data
  // We plot until we reach the goal + 10 years, or max years if unachievable.
  // Cap the plot points to ensure chart readability (e.g. max 50 points).
  const yearsToPlot = isAchievable ? Math.min(calculatedYears + 10, maxYears) : Math.min(30, maxYears);
  
  const chartData: ChartDataPoint[] = [];
  let chartCorpus = currentCorpus;

  for (let i = 0; i <= yearsToPlot; i++) {
    chartData.push({
      age: currentAge + i,
      corpus: Math.round(chartCorpus),
      target: Math.round(targetCorpus)
    });
    // Grow corpus for next year
    chartCorpus = chartCorpus * (1 + roiDecimal) + annualInvestment;
  }

  return {
    simpleFireNumber: Math.round(simpleFireNumber),
    adjustedFireLower: Math.round(adjustedFireLower),
    adjustedFireUpper: Math.round(adjustedFireUpper),
    yearsToReach: isAchievable ? calculatedYears : null,
    ageAtFire: isAchievable ? currentAge + calculatedYears : null,
    isAchievable,
    chartData
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
