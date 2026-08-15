import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Container } from '../common/Container';
import { FOOTER_TEXT } from '../../constants/text/footer';

export function Footer() {
  return (
    <footer className="bg-[#0A1324] text-slate-300 pt-12 sm:pt-16 pb-8 border-t border-slate-800/80 relative overflow-hidden">
      <Container size="lg">
        {/* Top 5-Column Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-10 pb-10">
          {/* Column 1: Brand Info & Socials & AI Summary (Span 4 cols) */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4 pr-0 md:pr-4">
            {/* Logo */}
            <Link to="/" className="inline-block">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {FOOTER_TEXT.brand}
              </span>
            </Link>

            {/* Tagline / Description */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              {FOOTER_TEXT.tagline}
            </p>

            {/* Email Contact + Social Links */}
            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <a
                href="mailto:sales@clarwiz.com"
                className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{FOOTER_TEXT.salesEmail}</span>
              </a>

              <span className="text-slate-600 select-none">|</span>

              {/* Social Icons (LinkedIn, X, YouTube) */}
              <div className="flex items-center gap-2.5">
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  title={FOOTER_TEXT.linkedinTitle}
                >
                  <span className="text-[11px] font-bold">{FOOTER_TEXT.linkedinLabel}</span>
                </a>

                {/* X / Twitter */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  title={FOOTER_TEXT.xTitle}
                >
                  {FOOTER_TEXT.xLabel}
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  title={FOOTER_TEXT.youtubeTitle}
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Ask AI to generate a summary */}
            <div className="pt-4 space-y-2">
              <span className="text-xs text-slate-400 font-normal block">
                {FOOTER_TEXT.aiSummaryPrompt}
              </span>

              {/* 5 AI Model Icons */}
              <div className="flex items-center gap-3 text-slate-300">
                {/* 1. ChatGPT / OpenAI */}
                <span
                  title={FOOTER_TEXT.chatgptTitle}
                  className="hover:text-white cursor-pointer transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.28 9.38a5.52 5.52 0 00-.47-4.48 5.6 5.6 0 00-5.85-2.67A5.5 5.5 0 0012 0a5.52 5.52 0 00-4.48.47 5.6 5.6 0 00-2.67 5.85A5.5 5.5 0 000 12c0 1.63.7 3.1 1.82 4.14a5.52 5.52 0 00.47 4.48 5.6 5.6 0 005.85 2.67A5.5 5.5 0 0012 24c1.63 0 3.1-.7 4.14-1.82a5.52 5.52 0 004.48-.47 5.6 5.6 0 002.67-5.85A5.5 5.5 0 0024 12c0-1.63-.7-3.1-1.72-2.62zM12 14.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                  </svg>
                </span>

                {/* 2. Google Gemini */}
                <span
                  title={FOOTER_TEXT.geminiTitle}
                  className="hover:text-blue-400 cursor-pointer transition-colors text-blue-400"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
                </span>

                {/* 3. Perplexity */}
                <span
                  title={FOOTER_TEXT.perplexityTitle}
                  className="hover:text-cyan-300 cursor-pointer transition-colors text-slate-300"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <line x1="4" y1="20" x2="20" y2="4" />
                  </svg>
                </span>

                {/* 4. Anthropic Claude */}
                <span
                  title={FOOTER_TEXT.claudeTitle}
                  className="hover:text-amber-400 cursor-pointer transition-colors text-amber-500"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5" />
                  </svg>
                </span>

                {/* 5. Mistral / Groq */}
                <span
                  title={FOOTER_TEXT.mistralTitle}
                  className="hover:text-orange-400 cursor-pointer transition-colors text-slate-300"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M4 6l4 12 4-12 4 12 4-12" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Use Cases (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-tight">
              {FOOTER_TEXT.useCasesHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300 font-normal">
              {FOOTER_TEXT.useCases.map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="hover:text-white transition-colors block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Compare (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-tight">
              {FOOTER_TEXT.compareHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300 font-normal">
              {FOOTER_TEXT.compareItems.map(item => (
                <li key={item}>
                  <a
                    href={`#compare-${item.toLowerCase()}`}
                    className="hover:text-white transition-colors block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-tight">
              {FOOTER_TEXT.companyHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300 font-normal">
              {FOOTER_TEXT.companyItems.map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="hover:text-white transition-colors block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Resources (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-tight">
              {FOOTER_TEXT.resourcesHeading}
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300 font-normal">
              {FOOTER_TEXT.resourcesItems.map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="hover:text-white transition-colors block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Bar: Ratings + 4 Compliance Certifications */}
        <div className="py-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: 2 Review Ratings Pill Badges */}
          <div className="flex items-center gap-3">
            {/* G2 Rating */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900/60 text-xs font-semibold text-white">
              <div className="w-3.5 h-3.5 rounded-xs bg-[#FF4F00] text-white flex items-center justify-center font-black text-[7px] leading-none">
                G
              </div>
              <span>{FOOTER_TEXT.g2Rating}</span>
            </div>

            {/* Capterra Rating */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900/60 text-xs font-semibold text-white">
              <span className="text-amber-400 text-xs">⭐</span>
              <span>{FOOTER_TEXT.capterraRating}</span>
            </div>
          </div>

          {/* Right: 4 Security Compliance Badges */}
          <div className="flex items-center gap-6 sm:gap-8 flex-wrap justify-center text-xs text-slate-300 font-medium">
            {/* SOC 1 Type II */}
            <div className="flex items-center gap-1.5">
              <svg
                className="w-5 h-5 text-slate-200 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="8" strokeDasharray="1.5 1.5" />
                <text
                  x="12"
                  y="14"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="5"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  SOC
                </text>
              </svg>
              <span>{FOOTER_TEXT.soc1Label}</span>
            </div>

            {/* SOC 2 Type II */}
            <div className="flex items-center gap-1.5">
              <svg
                className="w-5 h-5 text-slate-200 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="8" strokeDasharray="1.5 1.5" />
                <text
                  x="12"
                  y="14"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="4.5"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  SOC 2
                </text>
              </svg>
              <span>{FOOTER_TEXT.soc2Label}</span>
            </div>

            {/* ISO 27001 */}
            <div className="flex items-center gap-1.5">
              <svg
                className="w-5 h-5 text-slate-200 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
              </svg>
              <span>{FOOTER_TEXT.iso27001Label}</span>
            </div>

            {/* GDPR */}
            <div className="flex items-center gap-1.5">
              <svg
                className="w-5 h-5 text-slate-200 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="9" strokeDasharray="2 2" />
                <rect x="9" y="11" width="6" height="5" rx="1" fill="currentColor" />
                <path d="M10 11V9a2 2 0 114 0v2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span>{FOOTER_TEXT.gdprLabel}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Legal Links */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>{FOOTER_TEXT.copyright}</div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <a href="#privacy" className="hover:text-slate-200 transition-colors">
              {FOOTER_TEXT.privacyPolicy}
            </a>
            <a href="#cookies" className="hover:text-slate-200 transition-colors">
              {FOOTER_TEXT.cookiePreferences}
            </a>
            <a href="#sitemap" className="hover:text-slate-200 transition-colors">
              {FOOTER_TEXT.sitemap}
            </a>
            <a href="#llms-txt" className="hover:text-slate-200 transition-colors">
              {FOOTER_TEXT.llmsTxt}
            </a>
            <a href="#terms" className="hover:text-slate-200 transition-colors">
              {FOOTER_TEXT.termsOfService}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
