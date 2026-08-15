import { useState } from 'react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { DemoModal } from '../common/DemoModal';
import { Star } from 'lucide-react';
import { G2_BADGES } from '../../constants/g2Badges';
import type { G2BadgeItem } from '../../types/g2Badge.types';
import { CTA_BANNER_TEXT } from '../../constants/text/ctaBannerSection';

function G2Badge({
  season,
  title,
  accentColor,
  isCenter,
  offsetY = '',
  zIndex = 'z-10',
}: G2BadgeItem) {
  return (
    <div
      className={`relative flex flex-col items-center select-none transition-all duration-300 hover:-translate-y-1 shrink-0 ${offsetY} ${zIndex} ${
        isCenter ? 'scale-105 sm:scale-110' : 'scale-90 sm:scale-95'
      }`}
    >
      {/* Badge Container with G2 Ribbon Shape */}
      <div className="w-13.5 min-[360px]:w-15.5 min-[400px]:w-17.5 sm:w-24 md:w-28 bg-white rounded-t-xs shadow-md border border-slate-900 overflow-hidden flex flex-col items-center">
        {/* Top Header Tag */}
        <div className="w-full flex items-center justify-between bg-slate-100/90 px-0.5 sm:px-1.5 py-0.5 border-b border-slate-900">
          <span className="text-[5px] min-[360px]:text-[6px] sm:text-[8px] font-bold text-slate-700 uppercase tracking-tighter truncate max-w-[70%]">
            {season}
          </span>
          {/* Orange G2 Logo Mark */}
          <div className="w-2.5 h-2.5 min-[360px]:w-3 min-[360px]:h-3 sm:w-3.5 sm:h-3.5 rounded-xs bg-[#FF4F00] text-white flex items-center justify-center font-black text-[6px] min-[360px]:text-[7px] sm:text-[9px] leading-none shrink-0">
            G
          </div>
        </div>

        {/* Badge Title Body */}
        <div className="py-2 min-[360px]:py-2.5 sm:py-4 px-0.5 text-center flex items-center justify-center min-h-9.5 min-[360px]:min-h-11 sm:min-h-14.5 bg-white w-full">
          <span
            className={`leading-tight text-slate-950 px-0.5 ${
              isCenter
                ? 'text-[8.5px] min-[360px]:text-[9.5px] min-[400px]:text-[11px] sm:text-sm font-black'
                : 'text-[6.5px] min-[360px]:text-[7.5px] min-[400px]:text-[8.5px] sm:text-[11px] font-bold'
            }`}
          >
            {title}
          </span>
        </div>
      </div>

      {/* Pointed Ribbon Tail (Chevron Bottom) */}
      <div className="relative -mt-0.5 w-13.5 min-[360px]:w-15.5 min-[400px]:w-17.5 sm:w-24 md:w-28 h-2.5 min-[360px]:h-3 sm:h-5">
        <svg
          viewBox="0 0 100 24"
          preserveAspectRatio="none"
          className="w-full h-full drop-shadow-xs"
        >
          {/* Outer Border with Colored Ribbon Tip */}
          <polygon
            points="0,0 100,0 100,6 50,24 0,6"
            fill={accentColor}
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <polygon points="2,0 98,0 98,4 50,21 2,4" fill="#FFFFFF" />
          <polygon points="6,0 94,0 94,3 50,18 6,3" fill={accentColor} />
        </svg>
      </div>
    </div>
  );
}

export function CtaBannerSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white dark:bg-[#080612] relative overflow-hidden transition-colors">
      <Container size="lg">
        {/* Soft Lavender / Light Violet Banner */}
        <div className="relative rounded-3xl bg-[#D8D4FF] dark:bg-linear-to-r dark:from-[#1D144A] dark:via-[#281858] dark:to-[#171038] p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xs border border-purple-200/40 dark:border-purple-700/50">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: Headline, Subtitle & Book a Demo CTA */}
            <div className="lg:col-span-6 space-y-3 sm:space-y-4 text-left">
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-950 dark:text-white leading-[1.2] wrap-break-word">
                {CTA_BANNER_TEXT.headingLine1} <br />
                {CTA_BANNER_TEXT.headingLine2}
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-purple-200 font-normal leading-relaxed wrap-break-word">
                {CTA_BANNER_TEXT.subtitle}
              </p>
              <div className="pt-2 sm:pt-4">
                <Button
                  variant="primary"
                  onClick={() => setIsDemoOpen(true)}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#4F46E5] dark:bg-indigo-600 hover:bg-[#4338CA] dark:hover:bg-indigo-500 shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                >
                  {CTA_BANNER_TEXT.bookDemoCta}
                </Button>
              </div>
            </div>

            {/* Right Column: 5 Overlapping G2 Ribbon Badges + 5-Star Rating */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
              {/* Stepped Fan of 5 G2 Badges - Fully Responsive on small mobile < 425px */}
              <div className="flex items-center justify-center -space-x-1.5 min-[360px]:-space-x-2 sm:-space-x-3 w-full max-w-full sm:max-w-lg overflow-visible">
                {/* Stepped fan of 5 badges — data in constants/g2Badges */}
                {G2_BADGES.map((badge: G2BadgeItem) => (
                  <G2Badge key={badge.title} {...badge} />
                ))}
              </div>

              {/* G2 Logo + 5 Black Stars */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-5 sm:mt-8">
                {/* Stylized G2 Mark */}
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-slate-900 dark:border-purple-200 flex items-center justify-center font-black text-[10px] sm:text-xs text-slate-950 dark:text-purple-100 shrink-0">
                  <span className="text-[9px] sm:text-[11px] font-black">G</span>
                  <span className="text-[7px] sm:text-[8px] -mt-0.5 font-bold">2</span>
                </div>

                {/* 5 Solid Stars */}
                <div className="flex items-center gap-0.5 sm:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-950 dark:text-purple-200 fill-slate-950 dark:fill-purple-200 shrink-0"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </section>
  );
}
