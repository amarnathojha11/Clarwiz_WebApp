import { useState } from 'react';
import { useDisclosure } from './useDisclosure';
import { PRICING_PLANS, DEFAULT_SELECTED_PLAN } from '../constants/pricing';
import type { BillingCycle, ResolvedPricingPlan } from '../types/pricing.types';

/**
 * Owns the Pricing page state: billing cycle, the selected plan, and the
 * "book a demo" modal. Exposes the plans with their price already resolved
 * for the active billing cycle so the page stays presentational.
 */
export function usePricing() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [selectedPlan, setSelectedPlan] = useState(DEFAULT_SELECTED_PLAN);
  const demo = useDisclosure();

  const plans: ResolvedPricingPlan[] = PRICING_PLANS.map(plan => ({
    ...plan,
    price: billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice,
  }));

  return {
    billingCycle,
    setBillingCycle,
    selectedPlan,
    setSelectedPlan,
    plans,
    isDemoOpen: demo.isOpen,
    openDemo: demo.open,
    closeDemo: demo.close,
  };
}
