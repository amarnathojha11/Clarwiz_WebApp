import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { INTEGRATION_CATEGORIES } from '../constants/integrations';
import type { IntegrationTool } from '../types/integration.types';
import { useIntegrationFilter } from '../hooks/useIntegrationFilter';
import { Search, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { cn } from '../utils/cn';
import { INTEGRATIONS_PAGE_TEXT } from '../constants/text/integrationsPage';

export function IntegrationsPage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredIntegrations,
  } = useIntegrationFilter();

  return (
    <div className="py-10 sm:py-14 lg:py-16 bg-white dark:bg-[#080612] min-h-screen transition-colors">
      <Container size="lg">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2 block">
            {INTEGRATIONS_PAGE_TEXT.eyebrow}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
            {INTEGRATIONS_PAGE_TEXT.heading}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {INTEGRATIONS_PAGE_TEXT.subtitle}
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder={INTEGRATIONS_PAGE_TEXT.searchPlaceholder}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-purple-900/40 bg-white dark:bg-[#161130] text-slate-900 dark:text-white placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-xs"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto no-scrollbar">
            {INTEGRATION_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer',
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-[#161130] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#201844]'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredIntegrations.map((tool: IntegrationTool) => (
            <div
              key={tool.id}
              className="p-4 rounded-xl bg-white dark:bg-[#0E0B1F] border border-slate-200/80 dark:border-purple-900/40 shadow-2xs hover:border-indigo-300 dark:hover:border-purple-600 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ backgroundColor: tool.iconBg }}
                    >
                      {tool.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white">{tool.name}</h3>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono capitalize">
                        {tool.category}
                      </span>
                    </div>
                  </div>
                  {tool.popular && (
                    <Badge variant="green" size="sm">
                      <CheckCircle2 className="w-2.5 h-2.5 mr-1 inline" />
                      {INTEGRATIONS_PAGE_TEXT.popularBadge}
                    </Badge>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-purple-900/30 flex items-center justify-between text-[10px]">
                <span className="text-slate-400 dark:text-slate-500 font-mono">
                  {INTEGRATIONS_PAGE_TEXT.oauthLabel}
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-0.5">
                  {INTEGRATIONS_PAGE_TEXT.configureLabel} <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
