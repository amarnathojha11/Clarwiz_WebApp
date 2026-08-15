// Custom SVG Icons matching exact Figma company logos
export const CompanyLogos = {
  'erik-meyer': () => (
    <div className="flex items-center justify-center gap-1.5 text-slate-800 font-semibold text-xs sm:text-[13px]">
      <svg className="w-4 h-4 shrink-0 text-slate-800" viewBox="0 0 24 24" fill="currentColor">
        {/* Sunburst Asterisk Icon for Blackthorn */}
        <circle cx="12" cy="12" r="2.5" />
        <path
          d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span>Blackthorn</span>
    </div>
  ),
  'andrew-defenti': () => (
    <div className="flex items-center justify-center gap-1 text-slate-800 font-semibold text-xs sm:text-[13px]">
      <svg
        className="w-4 h-4 shrink-0 text-slate-800"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        {/* Circular Q Icon for Quantum Metric */}
        <circle cx="11" cy="11" r="7" />
        <path d="M16 16l4 4" />
      </svg>
      <div className="leading-none text-left">
        <span className="block text-[11px] sm:text-xs">Quantum</span>
        <span className="block text-[9px] sm:text-[10px] text-slate-500 font-normal -mt-0.5">
          Metric
        </span>
      </div>
    </div>
  ),
  'daniel-kang': () => (
    <div className="flex items-center justify-center gap-1.5 text-slate-800 font-semibold text-xs sm:text-[13px]">
      <svg
        className="w-4 h-4 shrink-0 text-slate-800"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        {/* Concentric rings for Allium */}
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
      <span>Allium</span>
    </div>
  ),
  'filipe-vizentim': () => (
    <div className="flex items-center justify-center gap-1 text-slate-800 font-semibold text-xs sm:text-[13px]">
      <svg className="w-4 h-4 shrink-0 text-slate-800" viewBox="0 0 24 24" fill="currentColor">
        {/* Stylized waveform M for Music.AI */}
        <path d="M4 16h2V8H4v8zm4 4h2V4H8v16zm4-6h2v-4h-2v4zm4 4h2V6h-2v12zm4-8h2v-2h-2v2z" />
      </svg>
      <span className="tracking-tight uppercase text-[11px] sm:text-xs font-bold">Music.AI</span>
    </div>
  ),
  'jean-thomas': () => (
    <div className="flex items-center justify-center gap-1.5 text-slate-800 font-semibold text-xs sm:text-[13px]">
      <svg
        className="w-4 h-4 shrink-0 text-slate-800"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        {/* Isometric Cube for parcelLab */}
        <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" />
        <path d="M12 11l8-4.5M12 11v9M12 11L4 6.5" />
      </svg>
      <span>parcelLab</span>
    </div>
  ),
};
