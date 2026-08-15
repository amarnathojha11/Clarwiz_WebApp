import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { BookOpen, ArrowRight } from 'lucide-react';
import { DOC_GUIDES, DOCS_CODE_SAMPLE } from '../constants/docs';
import { DOCS_PAGE_TEXT } from '../constants/text/docsPage';

export function DocsPage() {
  return (
    <div className="py-10 sm:py-14 lg:py-16 bg-white dark:bg-[#080612] min-h-screen transition-colors">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2 block">
            {DOCS_PAGE_TEXT.eyebrow}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
            {DOCS_PAGE_TEXT.heading}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">{DOCS_PAGE_TEXT.subtitle}</p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {DOC_GUIDES.map(guide => {
            const Icon = guide.icon;
            return (
              <a
                key={guide.title}
                href={guide.href}
                className="p-5 rounded-2xl bg-white dark:bg-[#0E0B1F] border border-slate-200/80 dark:border-purple-900/40 shadow-2xs hover:border-indigo-300 dark:hover:border-purple-600 transition-all group flex items-start gap-3.5"
              >
                <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                    <span>{guide.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{guide.desc}</p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Code Example */}
        <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-slate-950 dark:bg-[#0A0718] text-slate-200 border border-slate-800 dark:border-purple-950/70 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 dark:border-purple-900/40 pb-2.5 mb-3.5">
            <div className="flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-xs font-mono font-semibold text-slate-300">
                {DOCS_CODE_SAMPLE.fileName}
              </span>
            </div>
            <Badge variant="indigo" size="sm">
              {DOCS_CODE_SAMPLE.language}
            </Badge>
          </div>

          <pre className="font-mono text-xs overflow-x-auto text-slate-300 p-2 leading-relaxed no-scrollbar">
            <code>{DOCS_CODE_SAMPLE.code}</code>
          </pre>
        </div>
      </Container>
    </div>
  );
}
