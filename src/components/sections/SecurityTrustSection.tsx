import { Container } from '../common/Container';
import { ArrowUpRight } from 'lucide-react';
import { COMPLIANCE_BADGES } from '../../constants/complianceBadges';
import { SECURITY_TRUST_TEXT } from '../../constants/text/securityTrustSection';
import { cn } from '../../utils/cn';

export function SecurityTrustSection() {
  return (
    <section
      id="security"
      className="pt-12 sm:pt-16 lg:pt-20 pb-0 bg-[#0E091A] text-slate-100 relative overflow-hidden"
    >
      {/* Top Header inside Container */}
      <Container size="lg">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 sm:gap-10">
          {/* Left Column */}
          <div className="space-y-3 sm:space-y-4 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 select-none">
                {SECURITY_TRUST_TEXT.eyebrow}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white tracking-tight leading-[1.25]">
              {SECURITY_TRUST_TEXT.heading}
            </h2>

            <div className="pt-1 sm:pt-2">
              <a
                href="#security-docs"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors group cursor-pointer"
              >
                <span>{SECURITY_TRUST_TEXT.readMoreLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:max-w-md lg:pt-6">
            <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed">
              {SECURITY_TRUST_TEXT.description}
            </p>
          </div>
        </div>
      </Container>

      {/* Full-width 4 Compliance Badges Bar touching both screen edges horizontally */}
      <div className="w-full mt-10 sm:mt-14 border-t border-purple-900/30">
        <div className="grid grid-cols-2 md:grid-cols-4 w-full">
          {COMPLIANCE_BADGES.map((badge, idx) => (
            <div
              key={badge.id}
              className={cn(
                'py-7 sm:py-9 px-4 flex flex-col items-center justify-center text-center group cursor-default hover:bg-purple-950/20 transition-colors border-purple-900/30',
                // 2-column mobile layout: vertical divide between column 1 and column 2
                idx % 2 === 0 ? 'border-r' : '',
                // 2-column mobile layout: horizontal divide between row 1 and row 2
                idx < 2 ? 'border-b md:border-b-0' : '',
                // 4-column desktop layout (md+): vertical divide between all items except the last
                idx < 3 ? 'md:border-r' : 'md:border-r-0'
              )}
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                {badge.svg}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-white mt-3.5 tracking-tight group-hover:text-purple-200 transition-colors">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
