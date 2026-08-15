import { useState } from 'react';
import { VALUE_PROPS_DATA } from '../../constants/features';
import { VALUE_PROPS_TEXT } from '../../constants/text/valuePropsSection';
import { Container } from '../common/Container';
import { AlertCircle } from 'lucide-react';

export function ValuePropsSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      id="problem"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#080612] relative overflow-hidden border-t border-slate-100 dark:border-purple-950/40 transition-colors"
    >
      {/* Subtle ambient gradient mesh for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-87.5 bg-linear-to-r from-purple-100/30 via-indigo-50/20 to-pink-50/20 dark:from-purple-900/15 dark:via-indigo-900/10 dark:to-pink-900/10 blur-3xl pointer-events-none rounded-full" />

      <Container size="lg" className="relative z-10">
        {/* Section Header matching Figma Design */}
        <div className="max-w-4xl mb-8 sm:mb-10 lg:mb-12 text-left">
          {/* Eyebrow / Label */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 dark:text-slate-400 select-none">
              {VALUE_PROPS_TEXT.eyebrow}
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.2] text-slate-900 dark:text-white">
            {VALUE_PROPS_TEXT.headingLine1}
            <span className="block font-normal text-slate-400 dark:text-slate-400 mt-1 sm:mt-1.5">
              {VALUE_PROPS_TEXT.headingLine2}
            </span>
          </h2>
        </div>

        {/* 3-Column Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {VALUE_PROPS_DATA.map((prop, index) => {
            const isHovered = hoveredCard === prop.id;

            return (
              <div
                key={prop.id}
                onMouseEnter={() => setHoveredCard(prop.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-300 ease-out flex flex-col justify-between cursor-default
                  bg-white/90 dark:bg-[#0E0B1F]/90 backdrop-blur-sm border 
                  ${
                    isHovered
                      ? 'border-purple-300/90 dark:border-purple-600/70 shadow-xl shadow-purple-500/8 dark:shadow-purple-900/20 -translate-y-1.5'
                      : 'border-slate-200/80 dark:border-purple-900/40 shadow-xs hover:border-purple-200 dark:hover:border-purple-700/60 hover:shadow-md'
                  }
                `}
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >
                {/* Subtle top gradient accent glow on hover */}
                <div
                  className={`absolute inset-x-6 top-0 h-0.5 bg-linear-to-r from-transparent via-purple-500 to-transparent transition-opacity duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div>
                  {/* Icon & Title Row (exact Figma matching: Purple Alert Circle + Purple Title) */}
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
                    <div className="relative flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                      {/* Purple Alert Circle Icon matching Figma design */}
                      <AlertCircle className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.2] transition-transform duration-300 group-hover:scale-110" />
                      {/* Subtle soft pulse glow around icon */}
                      <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 tracking-tight transition-colors">
                      {prop.title}
                    </h3>
                  </div>

                  {/* Body Paragraph: Bold lead sentence + muted regular tail sentence */}
                  <p className="text-xs sm:text-sm md:text-[14.5px] leading-relaxed">
                    <span className="font-bold text-slate-900 dark:text-white block sm:inline">
                      {prop.leadText}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-normal">{prop.tailText}</span>
                  </p>
                </div>

                {/* Subtle bottom detail element for modern feel */}
                <div className="pt-6 mt-6 border-t border-slate-100/80 dark:border-purple-900/30 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-purple-600/80 dark:text-purple-300 bg-purple-50/80 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full">
                    {prop.badge || 'Friction Point'}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors flex items-center gap-0.5">
                    0{index + 1}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
