import { Link } from 'react-router-dom';
import { Container } from '../common/Container';
import { ArrowUpRight, Check } from 'lucide-react';
import { INTEGRATION_LOGOS } from '../../constants/integrationLogos';
import { INTEGRATION_ECOSYSTEM_TEXT } from '../../constants/text/integrationEcosystemSection';

export function IntegrationEcosystemSection() {
  return (
    <section
      id="integrations"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#080612] relative overflow-hidden border-t border-slate-100 dark:border-purple-950/40 transition-colors"
    >
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: 7x6 Clean Rounded Square Icon Grid (42 Icons) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-7 gap-2 sm:gap-2.5 p-3.5 sm:p-5 rounded-3xl bg-slate-50/60 dark:bg-[#0F0C22] border border-slate-100/90 dark:border-purple-900/40 shadow-2xs">
              {INTEGRATION_LOGOS.map(tool => (
                <div
                  key={tool.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-2xl bg-white dark:bg-[#181333] border border-slate-200/80 dark:border-purple-900/40 shadow-2xs flex items-center justify-center p-2 hover:scale-110 hover:shadow-md hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 cursor-pointer"
                  title={tool.name}
                >
                  {tool.svg}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Exact Copy, Typography & Checklist */}
          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 dark:text-slate-400 select-none">
                {INTEGRATION_ECOSYSTEM_TEXT.eyebrow}
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.2]">
              {INTEGRATION_ECOSYSTEM_TEXT.heading}
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-[15px] text-slate-500 dark:text-slate-400 font-normal leading-relaxed max-w-xl">
              {INTEGRATION_ECOSYSTEM_TEXT.description}
            </p>

            {/* Primary Action Button */}
            <div className="pt-2">
              <Link
                to="/integrations"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white dark:bg-[#161130] hover:bg-slate-50 dark:hover:bg-[#201844] border border-slate-200 dark:border-purple-900/50 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold shadow-xs hover:border-slate-300 dark:hover:border-purple-700/60 transition-all cursor-pointer"
              >
                {INTEGRATION_ECOSYSTEM_TEXT.primaryActionLabel}
              </Link>
            </div>

            {/* Secondary Link: Need a custom connector? Talk to us ↗ */}
            <div className="pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span>{INTEGRATION_ECOSYSTEM_TEXT.customConnectorPrompt}</span>
              <a
                href="#contact"
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors inline-flex items-center gap-0.5 group"
              >
                <span>{INTEGRATION_ECOSYSTEM_TEXT.customConnectorLinkLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* 3 Checkpoint Bullets matching Figma Design */}
            <div className="space-y-3 pt-3">
              {INTEGRATION_ECOSYSTEM_TEXT.checkpoints.map((point, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
