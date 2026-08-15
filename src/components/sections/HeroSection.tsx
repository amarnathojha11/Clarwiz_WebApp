import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { InteractiveDashboardPreview } from './InteractiveDashboardPreview';
import { DemoModal } from '../common/DemoModal';
import { useDisclosure } from '../../hooks/useDisclosure';
import { TRUSTED_COMPANIES } from '../../constants/companies';
import { HERO_SECTION_TEXT } from '../../constants/text/heroSection';

export function HeroSection() {
  const { isOpen: isDemoOpen, open: openDemo, close: closeDemo } = useDisclosure();

  return (
    <section className="relative pt-6 pb-8 md:pt-10 md:pb-12 overflow-hidden bg-white dark:bg-[#080612] transition-colors">
      <Container size="lg" className="text-center">
        {/* Grey sentence above headline */}
        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 font-normal mb-2.5 sm:mb-3 tracking-normal">
          {HERO_SECTION_TEXT.eyebrow}
        </p>

        {/* Main Headline (proportional and clean) */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.18] max-w-3xl mx-auto">
          {HERO_SECTION_TEXT.headingLine1} <br className="hidden sm:inline" />
          {HERO_SECTION_TEXT.headingLine2}
        </h1>

        {/* Subtitle text matching image */}
        <p className="mt-3.5 text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          {HERO_SECTION_TEXT.subtitle}
        </p>

        {/* Blue CTA Button */}
        <div className="mt-5 flex items-center justify-center">
          <Button variant="primary" size="lg" onClick={openDemo}>
            {HERO_SECTION_TEXT.bookDemoCta}
          </Button>
        </div>

        {/* Smooth Auto-Moving Company Names Marquee */}
        <div className="mt-8 sm:mt-10 max-w-4xl mx-auto relative overflow-hidden py-2.5">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-linear-to-r from-white dark:from-[#080612] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-linear-to-l from-white dark:from-[#080612] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee items-center gap-10 sm:gap-14 select-none opacity-50 dark:opacity-70 hover:opacity-100 transition-opacity">
            {[...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES].map((comp, idx) => (
              <div
                key={`${comp.name}-${idx}`}
                className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-semibold text-xs sm:text-sm tracking-tight whitespace-nowrap"
              >
                <span className="text-slate-800 dark:text-slate-200 font-bold">{comp.logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Interactive UI Screen Mockup */}
        <div className="mt-6 sm:mt-8">
          <InteractiveDashboardPreview />
        </div>
      </Container>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={closeDemo} />
    </section>
  );
}
