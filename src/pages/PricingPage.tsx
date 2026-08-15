import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { DemoModal } from '../components/common/DemoModal';
import { Check } from 'lucide-react';
import { cn } from '../utils/cn';
import { usePricing } from '../hooks/usePricing';
import { PRICING_PAGE_TEXT } from '../constants/text/pricingPage';

export function PricingPage() {
  const {
    billingCycle,
    setBillingCycle,
    selectedPlan,
    setSelectedPlan,
    plans,
    isDemoOpen,
    openDemo,
    closeDemo,
  } = usePricing();

  return (
    <div className="pt-6 pb-8 sm:pt-8 sm:pb-10 bg-white dark:bg-[#080612] min-h-screen transition-colors">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2 block">
            {PRICING_PAGE_TEXT.eyebrow}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
            {PRICING_PAGE_TEXT.heading}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">{PRICING_PAGE_TEXT.subtitle}</p>

          {/* Billing Switcher */}
          <div className="mt-6 inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-[#161130] border border-slate-200 dark:border-purple-900/40">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer',
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-[#221848] text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {PRICING_PAGE_TEXT.billingMonthly}
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1',
                billingCycle === 'annual'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              <span>{PRICING_PAGE_TEXT.billingAnnual}</span>
              <span className="text-[9px] bg-emerald-400 text-slate-950 font-bold px-1 rounded-full">
                {PRICING_PAGE_TEXT.annualDiscount}
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map(plan => (
            <div
              key={plan.name}
              onClick={() => setSelectedPlan(plan.name)}
              className={cn(
                'rounded-2xl p-7 sm:p-9 transition-all flex flex-col justify-between relative cursor-pointer bg-white dark:bg-[#0E0B1F] border-2',
                plan.name === selectedPlan
                  ? 'border-indigo-600 dark:border-indigo-500 shadow-lg dark:shadow-purple-950/50'
                  : 'border-slate-200/80 dark:border-purple-900/40 shadow-2xs hover:border-indigo-300 dark:hover:border-purple-700/60 hover:shadow-md'
              )}
            >
              {plan.isPopular && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full shadow-xs">
                  {PRICING_PAGE_TEXT.mostPopularBadge}
                </span>
              )}
              <div>
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1.5 mb-5">
                  <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight font-mono">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{plan.period}</span>
                </div>

                <div className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-purple-900/30 mb-6">
                  {plan.features.map(feat => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <div className="p-0.5 rounded bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Button variant={plan.ctaVariant} size="md" className="w-full" onClick={openDemo}>
                  {plan.ctaText}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={closeDemo} />
    </div>
  );
}
