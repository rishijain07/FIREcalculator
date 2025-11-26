export interface FireInputs {
  annualExpenses: number;
  currentCorpus: number;
  annualInvestment: number;
  withdrawalRate: number; // percentage
  expectedRoi: number; // percentage
  inflation: number; // percentage
  currentAge: number;
  longevityAge: number;
}

export interface ChartDataPoint {
  age: number;
  corpus: number;
  target: number;
}

export interface CalculationResult {
  simpleFireNumber: number;
  adjustedFireLower: number;
  adjustedFireUpper: number;
  yearsToReach: number | null;
  ageAtFire: number | null;
  isAchievable: boolean;
  chartData: ChartDataPoint[];
}

export enum AppStep {
  INPUT = 'INPUT',
  CALCULATING = 'CALCULATING',
  RESULTS = 'RESULTS',
  REFLECTION_PROMPT = 'REFLECTION_PROMPT',
  ANALYZING = 'ANALYZING',
  FINAL_INSIGHT = 'FINAL_INSIGHT',
}

export interface GeminiReflectionResult {
  summary: string[];
  reflection: string;
}