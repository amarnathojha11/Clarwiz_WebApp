import { useState, useEffect } from 'react';
import { Container } from '../common/Container';
import { TESTIMONIALS_DATA } from '../../constants/testimonials';
import { CompanyLogos } from '../../constants/companyLogos';
import { cn } from '../../utils/cn';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Gentle auto-rotation that pauses when user hovers
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#080612] relative overflow-hidden border-t border-slate-100 dark:border-purple-950/40 transition-colors"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <Container size="lg">
        <div className="max-w-5xl mx-auto text-center">
          {/* Top Double Quote Icon in Dark Purple matching Figma */}
          <div className="flex justify-center mb-4 sm:mb-5">
            <svg
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#4C1D95] dark:text-purple-400"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Main Large Quote in Deep Purple */}
          <div className="min-h-24 sm:min-h-28 md:min-h-32 flex items-center justify-center">
            <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-medium text-[#2E1065] dark:text-purple-200 leading-[1.4] tracking-tight transition-all duration-300 ease-out">
              "{current.quote}"
            </blockquote>
          </div>

          {/* 5 Authors & Companies Horizontal Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 max-w-5xl mx-auto mt-8 sm:mt-10 items-start">
            {TESTIMONIALS_DATA.map((item, idx) => {
              const isSelected = idx === currentIndex;
              const LogoComponent = CompanyLogos[item.id as keyof typeof CompanyLogos];

              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={cn(
                    'group flex flex-col items-center text-center cursor-pointer transition-all duration-300 outline-none',
                    isSelected
                      ? 'opacity-100 scale-100'
                      : 'opacity-40 hover:opacity-85 scale-95 hover:scale-100'
                  )}
                >
                  {/* Circular Avatar with soft lavender ring */}
                  <div className="relative">
                    <div
                      className={cn(
                        'w-14 h-14 sm:w-16 sm:h-16 rounded-full p-0.5 bg-linear-to-b from-purple-200 to-purple-100 dark:from-purple-800 dark:to-purple-950 transition-transform duration-300',
                        isSelected && 'ring-2 ring-[#4C1D95]/30 dark:ring-purple-400/50'
                      )}
                    >
                      <img
                        src={item.avatar}
                        alt={item.author}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Active Indicator Bar underneath avatar */}
                  <div
                    className={cn(
                      'w-14 sm:w-16 h-[2.5px] rounded-full mt-3 transition-all duration-300',
                      isSelected ? 'bg-[#4C1D95] dark:bg-purple-400 scale-x-100' : 'bg-transparent scale-x-0'
                    )}
                  />

                  {/* Company Logo + Name */}
                  <div className="mt-3.5 flex items-center justify-center">
                    {LogoComponent ? (
                      <LogoComponent />
                    ) : (
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{item.company}</span>
                    )}
                  </div>

                  {/* Author Name */}
                  <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm mt-1.5 tracking-tight">
                    {item.author}
                  </div>

                  {/* Role */}
                  <div className="text-[11px] sm:text-xs text-slate-400 dark:text-slate-400 font-normal leading-snug mt-0.5">
                    {item.role}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
