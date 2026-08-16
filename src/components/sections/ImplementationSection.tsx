import { useState, useEffect, useRef } from 'react';
import { Container } from '../common/Container';
import { ShieldCheck, LayoutGrid, MessageSquare } from 'lucide-react';
import { useOrbitRotation } from '../../hooks/useOrbitRotation';
import { FDE_ENGINEERS } from '../../constants/engineers';
import { IMPLEMENTATION_TEXT } from '../../constants/text/implementationSection';

export function ImplementationSection() {
  const {
    rotationAngle,
    setIsHovered,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  } = useOrbitRotation(0.00022, 0.0045);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const total = FDE_ENGINEERS.length;
  const step = (2 * Math.PI) / total;
  const currentFocusIndex = (rotationAngle / step) % total;

  const isPointerDownRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDownRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback if setPointerCapture is unsupported
    }
    handleDragStart(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    handleDragMove(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Fallback
    }
    handleDragEnd();
  };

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
          {/* Left Card: FDE-led guidance with 5-Item Focused Linear Carousel */}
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

            {/* 5-Photo Focused Showcase with Silky Smooth Hardware-Accelerated Orbit */}
            <div className="mt-7 pt-2 pb-2 w-full">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                  setIsHovered(false);
                  if (isPointerDownRef.current) {
                    handleDragEnd();
                    isPointerDownRef.current = false;
                  }
                }}
                className="relative h-28 sm:h-32 w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden touch-pan-y"
                style={{
                  touchAction: 'pan-y',
                  WebkitUserSelect: 'none',
                  userSelect: 'none',
                }}
              >
                {FDE_ENGINEERS.map((eng, idx) => {
                  // Calculate shortest circular distance from focus point
                  let dist = (idx - currentFocusIndex) % total;
                  if (dist > total / 2) dist -= total;
                  if (dist < -total / 2) dist += total;

                  const absDist = Math.abs(dist);

                  // Only render items within the visible forward arc (|dist| <= 2.6)
                  if (absDist > 2.6) {
                    return null;
                  }

                  // Responsive spacing between photos
                  const spacing = isMobile ? 54 : 74;
                  const x = dist * spacing;
                  const y = Math.pow(dist, 2) * 2.2; // Subtle graceful curve

                  // Smooth continuous scale
                  const scale =
                    absDist <= 1
                      ? 1.28 - absDist * 0.33
                      : Math.max(0.55, 0.95 - (absDist - 1) * 0.25);

                  // Continuous opacity calculation that smoothly hits 0 at the boundary
                  let opacity: number;
                  if (absDist <= 0.5) {
                    opacity = 1;
                  } else if (absDist <= 1.5) {
                    opacity = 1 - (absDist - 0.5) * 0.35;
                  } else {
                    opacity = Math.max(0, 0.65 - (absDist - 1.5) * 0.65);
                  }

                  // Smooth mathematical glow for center focused photo
                  const glowOpacity = Math.max(0, Math.min(1, 1 - absDist * 1.5));
                  const zIndex = Math.max(1, Math.round((3 - absDist) * 10));

                  return (
                    <div
                      key={idx}
                      style={{
                        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                        WebkitTransform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                        opacity,
                        zIndex,
                        willChange: 'transform, opacity',
                        WebkitBackfaceVisibility: 'hidden',
                        backfaceVisibility: 'hidden',
                      }}
                      className="absolute flex items-center justify-center pointer-events-none"
                    >
                      <div
                        className={`relative w-11 h-11 sm:w-13 sm:h-13 rounded-full ${eng.bg} p-0.5 select-none`}
                      >
                        {/* Standard Ring for perimeter avatars */}
                        <div
                          className="absolute inset-0 rounded-full ring-1 ring-slate-300 dark:ring-purple-800/80 shadow-xs pointer-events-none"
                          style={{ opacity: 1 - glowOpacity }}
                        />

                        {/* Glowing Purple Ring & Shadow for Center Avatar */}
                        <div
                          className="absolute inset-0 rounded-full ring-3 ring-purple-600 dark:ring-purple-500 shadow-lg shadow-purple-500/35 pointer-events-none"
                          style={{ opacity: glowOpacity }}
                        />

                        {/* Avatar Image */}
                        <img
                          src={eng.img}
                          alt={eng.name}
                          className="w-full h-full rounded-full object-cover relative z-10 pointer-events-none"
                          loading="eager"
                          decoding="async"
                          draggable={false}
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

