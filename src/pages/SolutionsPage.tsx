import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { DemoModal } from '../components/common/DemoModal';
import { DEPARTMENT_WORKFLOWS } from '../constants/workflows';
import { useDisclosure } from '../hooks/useDisclosure';
import { CheckCircle2 } from 'lucide-react';
import { SOLUTIONS_PAGE_TEXT } from '../constants/text/solutionsPage';

export function SolutionsPage() {
  const { isOpen: isDemoOpen, open: openDemo, close: closeDemo } = useDisclosure();

  return (
    <div className="py-10 sm:py-14 lg:py-16 bg-white dark:bg-[#080612] transition-colors min-h-screen">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2 block">
            {SOLUTIONS_PAGE_TEXT.eyebrow}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
            {SOLUTIONS_PAGE_TEXT.heading}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">{SOLUTIONS_PAGE_TEXT.subtitle}</p>
        </div>

        {/* Solutions Grid */}
        <div className="space-y-12">
          {DEPARTMENT_WORKFLOWS.map((dept, i) => (
            <div
              key={dept.id}
              id={dept.id}
              className="p-6 sm:p-8 rounded-2xl bg-slate-50/60 dark:bg-[#0F0C22] border border-slate-200/80 dark:border-purple-900/40 shadow-2xs flex flex-col lg:flex-row gap-6 items-start justify-between"
            >
              <div className="lg:max-w-xl space-y-3.5">
                <div className="flex items-center gap-2">
                  <Badge variant="indigo" size="sm">
                    {dept.badge}
                  </Badge>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                    {SOLUTIONS_PAGE_TEXT.solutionNumberPrefix}
                    {i + 1}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  {dept.name}: {dept.headline}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {dept.description}
                </p>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {dept.metrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-white dark:bg-[#161130] border border-slate-200/70 dark:border-purple-900/40">
                      <div className="text-base font-bold text-indigo-600 dark:text-indigo-400">{m.value}</div>
                      <div className="text-[10px] font-semibold text-slate-700 dark:text-slate-300">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <Button variant="primary" size="sm" onClick={openDemo}>
                    {SOLUTIONS_PAGE_TEXT.bookDemoForPrefix}
                    {dept.name}
                  </Button>
                </div>
              </div>

              {/* Steps simulation preview */}
              <div className="w-full lg:w-80 bg-slate-900 dark:bg-[#0A0718] rounded-xl p-4 text-slate-200 border border-slate-800 dark:border-purple-950/60 space-y-2.5 shrink-0">
                <div className="text-xs font-bold text-indigo-300 dark:text-indigo-400 border-b border-slate-800 dark:border-purple-900/40 pb-1.5 flex items-center justify-between">
                  <span>{SOLUTIONS_PAGE_TEXT.workflowsAutomated}</span>
                  <span className="text-[9px] bg-indigo-950 text-indigo-300 px-1.5 py-0.5 rounded font-mono">
                    {SOLUTIONS_PAGE_TEXT.alwaysOnBadge}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {dept.steps.map(step => (
                    <div
                      key={step.id}
                      className="p-2 rounded-lg bg-slate-950/60 dark:bg-[#110D26] border border-slate-800 dark:border-purple-900/30 text-xs"
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300">
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          {step.agent}
                        </span>
                        <span className="text-[9px] font-mono text-indigo-400">
                          {step.timestamp}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                        {step.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={closeDemo} />
    </div>
  );
}
