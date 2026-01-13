import { pricingPlans, type PricingPlan } from '@/config/pricing';

export function estimateCost(minutes: number, planId: PricingPlan['id']) {
  const plan = pricingPlans.find((entry) => entry.id === planId);
  if (!plan) {
    throw new Error(`Unknown plan: ${planId}`);
  }

  const overageMinutes = Math.max(0, minutes - plan.includedMinutes);
  const overageCost = overageMinutes * plan.overagePerMinute;
  return {
    basePrice: plan.basePrice,
    overageMinutes,
    overageCost,
    total: plan.basePrice + overageCost
  };
}
