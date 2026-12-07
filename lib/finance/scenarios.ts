import type { ScenarioInput } from '@/types/finance';
import { calculateBreakEven } from './break-even';
import { calculateProfitLoss } from './profit-loss';

export function calculateScenario(input: ScenarioInput) {
  const profitLoss = calculateProfitLoss({
    units: input.units,
    price: input.price,
    variableCostPerUnit: input.variableCostPerUnit,
    fixedCosts: input.fixedCosts,
    currency: input.currency,
  });
  const breakEven = calculateBreakEven(
    input.price,
    input.variableCostPerUnit,
    input.fixedCosts,
    input.currency,
  );

  return {
    name: input.name,
    currency: input.currency,
    profitLoss,
    breakEven,
  };
}

export function compareScenarios(inputs: ScenarioInput[]) {
  return inputs.map((input) => calculateScenario({
    ...input,
    name: input.name,
  }));
}
