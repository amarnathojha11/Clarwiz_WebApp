import type { ButtonProps } from '../components/common/Button';

export type BillingCycle = 'monthly' | 'annual';

export interface PricingPlan {
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  period: string;
  desc: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
  ctaVariant: NonNullable<ButtonProps['variant']>;
}

/** A {@link PricingPlan} with the price resolved for the active billing cycle. */
export interface ResolvedPricingPlan extends PricingPlan {
  price: string;
}
