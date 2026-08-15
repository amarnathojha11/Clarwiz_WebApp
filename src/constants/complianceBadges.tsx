import type { ComplianceBadge } from '../types/security.types';

// Compliance Badge SVG Icons matching exact Figma design
export const COMPLIANCE_BADGES: ComplianceBadge[] = [
  {
    id: 'soc-1',
    label: 'SOC 1 Type II',
    svg: (
      <svg className="w-10 h-10 sm:w-11 sm:h-11 text-slate-200" viewBox="0 0 48 48" fill="none">
        {/* Double Circular Badge for AICPA SOC 1 */}
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 2"
          opacity="0.6"
        />
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.8" />
        <text
          x="24"
          y="16"
          textAnchor="middle"
          fill="currentColor"
          fontSize="5"
          fontWeight="bold"
          letterSpacing="0.5"
          fontFamily="sans-serif"
        >
          AICPA
        </text>
        <text
          x="24"
          y="26"
          textAnchor="middle"
          fill="currentColor"
          fontSize="8"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          SOC
        </text>
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill="currentColor"
          fontSize="5"
          fontWeight="bold"
          letterSpacing="0.5"
          fontFamily="sans-serif"
        >
          TYPE II
        </text>
      </svg>
    ),
  },
  {
    id: 'soc-2',
    label: 'SOC 2 Type II',
    svg: (
      <svg className="w-10 h-10 sm:w-11 sm:h-11 text-slate-200" viewBox="0 0 48 48" fill="none">
        {/* Double Circular Badge for AICPA SOC 2 */}
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 2"
          opacity="0.6"
        />
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.8" />
        <text
          x="24"
          y="16"
          textAnchor="middle"
          fill="currentColor"
          fontSize="5"
          fontWeight="bold"
          letterSpacing="0.5"
          fontFamily="sans-serif"
        >
          AICPA
        </text>
        <text
          x="24"
          y="25"
          textAnchor="middle"
          fill="currentColor"
          fontSize="7"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          SOC 2
        </text>
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill="currentColor"
          fontSize="5"
          fontWeight="bold"
          letterSpacing="0.5"
          fontFamily="sans-serif"
        >
          TYPE II
        </text>
      </svg>
    ),
  },
  {
    id: 'iso-27001',
    label: 'ISO 27001',
    svg: (
      <svg className="w-10 h-10 sm:w-11 sm:h-11 text-slate-200" viewBox="0 0 48 48" fill="none">
        {/* ISO 27001 Globe Security Badge */}
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.8" />
        <ellipse cx="24" cy="24" rx="8" ry="18" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 24h36M8 15h32M8 33h32" stroke="currentColor" strokeWidth="1.4" />
        <rect
          x="14"
          y="19"
          width="20"
          height="10"
          rx="3"
          fill="#0E091A"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <text
          x="24"
          y="26.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.5"
          fontWeight="bold"
          letterSpacing="0.5"
          fontFamily="sans-serif"
        >
          ISO
        </text>
      </svg>
    ),
  },
  {
    id: 'gdpr',
    label: 'GDPR',
    svg: (
      <svg className="w-10 h-10 sm:w-11 sm:h-11 text-slate-200" viewBox="0 0 48 48" fill="none">
        {/* GDPR European Star Circle with Lock Icon */}
        <g fill="currentColor">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 24 + 17 * Math.sin(rad);
            const cy = 24 - 17 * Math.cos(rad);
            return <circle key={i} cx={cx} cy={cy} r="1.5" fill="currentColor" />;
          })}
        </g>
        {/* Padlock */}
        <rect x="18" y="22" width="12" height="10" rx="2" fill="currentColor" />
        <path
          d="M21 22v-3a3 3 0 016 0v3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="26.5" r="1" fill="#0E091A" />
      </svg>
    ),
  },
];
