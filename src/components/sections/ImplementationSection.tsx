import { Container } from '../common/Container';
import { ShieldCheck, LayoutGrid, MessageSquare } from 'lucide-react';
import { useOrbitRotation } from '../../hooks/useOrbitRotation';
import { FDE_ENGINEERS } from '../../constants/engineers';
import { IMPLEMENTATION_TEXT } from '../../constants/text/implementationSection';

export function ImplementationSection() {
  const { rotationAngle, isDragging, handleDragStart, handleDragMove, handleDragEnd } =
    useOrbitRotation();

  const total = FDE_ENGINEERS.length;
  const step = (2 * Math.PI) / total;
  const currentFocusIndex = (rotationAngle / step) % total;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#080612] relative overflow-hidden border-t border-slate-100 dark:border-purple-950/40 transition-colors">
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.2] wrap-break-word">
            {IMPLEMENTATION_TEXT.headingLine1} <br />
            {IMPLEMENTATION_TEXT.headingLine2}
          </h2>
          <p className="mt-3.5 text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 font-normal max-w-xl mx-auto leading-relaxed wrap-break-word">
            {IMPLEMENTATION_TEXT.subtitle}
          </p>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-5xl mx-auto items-start">
          {/* Left Card: FDE-led guidance with 5-Item Focused Linear Carousel (Back items hidden) */}
          <div className="lg:col-span-7 bg-[#F7F7F9] dark:bg-[#0E0B1F] rounded-3xl p-6 sm:p-8 border border-slate-200/70 dark:border-purple-900/40 shadow-xs hover:border-purple-200 dark:hover:border-purple-700/60 transition-all flex flex-col justify-start w-full">
            {/* Header */}
            <div className="flex items-center gap-2 mb-2 text-purple-600 dark:text-purple-400">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white tracking-tight wrap-break-word">
                {IMPLEMENTATION_TEXT.fdeGuidanceTitle}
              </h3>
            </div>

            {/* Description - Wraps cleanly inside container */}
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal wrap-break-word overflow-hidden w-full">
              {IMPLEMENTATION_TEXT.fdeGuidanceDescription}
            </p>

            {/* 5-Photo Focused Showcase (1 Center Focused + 2 Left Faded + 2 Right Faded) */}
            <div className="mt-7 pt-2 pb-2 w-full">
              <div
                onMouseDown={e => handleDragStart(e.clientX)}
                onMouseMove={e => handleDragMove(e.clientX)}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={e => handleDragStart(e.touches[0].clientX)}
                onTouchMove={e => handleDragMove(e.touches[0].clientX)}
                onTouchEnd={handleDragEnd}
                className="relative h-28 sm:h-32 w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden touch-none"
              >
                {FDE_ENGINEERS.map((eng, idx) => {
                  // Calculate shortest circular distance from focus
                  let dist = (idx - currentFocusIndex) % total;
                  if (dist > total / 2) dist -= total;
                  if (dist < -total / 2) dist += total;

                  const absDist = Math.abs(dist);

                  // STRICTLY show only the 5 front photos (|dist| <= 2.2). Hide all back images completely!
                  if (absDist > 2.2) {
                    return null;
                  }

                  // Responsive spacing between the 5 photos
                  const spacing =
                    typeof window !== 'undefined' && window.innerWidth < 640 ? 54 : 74;
                  const x = dist * spacing;
                  const y = Math.pow(dist, 2) * 2; // subtle graceful curve

                  // Depth & Focus Styling (assigned in every branch below)
                  let scale: number;
                  let opacity: number;
                  let ringClasses: string;

                  if (absDist < 0.5) {
                    // Center Focused Photo: Large, 100% sharp, prominent purple ring & shadow
                    scale = 1.3 - absDist * 0.3; // 1.3x scale at exact center
                    opacity = 1;
                    ringClasses = 'ring-3 ring-purple-600 dark:ring-purple-500 shadow-lg shadow-purple-500/25 z-30';
                  } else if (absDist < 1.5) {
                    // Mid Left / Right Photo: Medium size, slightly faded
                    scale = 0.95 - (absDist - 0.5) * 0.15;
                    opacity = 0.72 - (absDist - 0.5) * 0.2;
                    ringClasses = 'ring-1 ring-slate-300 dark:ring-purple-800 shadow-sm z-20';
                  } else {
                    // Far Left / Far Right Photo: Small, more faded
                    scale = 0.8 - (absDist - 1.5) * 0.15;
                    opacity = 0.38 - (absDist - 1.5) * 0.25;
                    ringClasses = 'ring-1 ring-slate-200/80 dark:ring-purple-900/50 z-10';
                  }

                  const zIndex = Math.round((3 - absDist) * 10);

                  return (
                    <div
                      key={idx}
                      style={{
                        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                        opacity: Math.max(0, opacity),
                        zIndex,
                        transition: isDragging
                          ? 'none'
                          : 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease-out',
                      }}
                      className="absolute flex items-center justify-center pointer-events-none"
                    >
                      <div
                        className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full ${eng.bg} p-0.5 transition-all duration-200 ${ringClasses}`}
                      >
                        <img
                          src={eng.img}
                          alt={eng.name}
                          className="w-full h-full rounded-full object-cover pointer-events-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Feature Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            {/* Card 1: Flexible implementation */}
            <div className="bg-[#F7F7F9] dark:bg-[#0E0B1F] rounded-3xl p-6 sm:p-7 border border-slate-200/70 dark:border-purple-900/40 shadow-xs hover:border-purple-200 dark:hover:border-purple-700/60 transition-colors w-full">
              <div className="w-7 h-7 rounded-lg text-purple-600 dark:text-purple-400 flex items-center mb-2">
                <LayoutGrid className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white tracking-tight mb-1.5 wrap-break-word">
                {IMPLEMENTATION_TEXT.flexibleImplementationTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal wrap-break-word">
                {IMPLEMENTATION_TEXT.flexibleImplementationDescription}
              </p>
            </div>

            {/* Card 2: Real-time support */}
            <div className="bg-[#F7F7F9] dark:bg-[#0E0B1F] rounded-3xl p-6 sm:p-7 border border-slate-200/70 dark:border-purple-900/40 shadow-xs hover:border-purple-200 dark:hover:border-purple-700/60 transition-colors w-full">
              <div className="w-7 h-7 rounded-lg text-purple-600 dark:text-purple-400 flex items-center mb-2">
                <MessageSquare className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white tracking-tight mb-1.5 wrap-break-word">
                {IMPLEMENTATION_TEXT.realTimeSupportTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal wrap-break-word">
                {IMPLEMENTATION_TEXT.realTimeSupportDescription}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
