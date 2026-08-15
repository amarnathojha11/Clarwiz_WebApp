import { Container } from '../common/Container';
import { FEATURE_DEEP_DIVE_DATA } from '../../constants/features';
import { MEMORY_TABS, SEARCH_QUERIES } from '../../constants/featureDemos';
import { FEATURE_DEEP_DIVE_TEXT } from '../../constants/text/featureDeepDiveSection';
import { useFeatureDemos } from '../../hooks/useFeatureDemos';
import {
  Brain,
  Sparkles,
  Bot,
  Truck,
  Mail,
  CheckCircle2,
  Search,
  Pin,
  Bell,
  Play,
  ShieldCheck,
  ShieldAlert,
  Sliders,
  Check,
  OctagonAlert,
  ArrowRight,
  Workflow,
  Radio,
  FileText,
  Clock,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export function FeatureDeepDiveSection() {
  const {
    activeMemoryTab,
    setActiveMemoryTab,
    swarmRunning,
    setSwarmRunning,
    activeSearchQuery,
    setActiveSearchQuery,
    isPinned,
    setIsPinned,
    alertSet,
    setAlertSet,
    autonomyLevel,
    setAutonomyLevel,
    signOffStatus,
    setSignOffStatus,
    emergencyStopped,
    setEmergencyStopped,
  } = useFeatureDemos();

  return (
    <section
      id="solution"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#080612] relative overflow-hidden border-t border-slate-100 dark:border-purple-950/40 transition-colors"
    >
      <Container size="lg">
        {/* Section Header matching Figma Design */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-2 mb-2.5 sm:mb-3">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 dark:text-slate-400 select-none">
              {FEATURE_DEEP_DIVE_TEXT.sectionEyebrow}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.2]">
            {FEATURE_DEEP_DIVE_TEXT.headingLine1} <br className="hidden sm:inline" />
            {FEATURE_DEEP_DIVE_TEXT.headingLine2}
          </h2>
        </div>

        {/* 4 Alternating Zig-zag Feature Blocks */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {FEATURE_DEEP_DIVE_DATA.map((feature, idx) => {
            const isEven = idx % 2 !== 0; // Even rows: Image Left, Text Right; Odd rows: Text Left, Image Right

            return (
              <div
                key={feature.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Text Content Column */}
                <div
                  className={cn(
                    'lg:col-span-5 space-y-5',
                    isEven ? 'order-1 lg:order-2' : 'order-1 lg:order-1'
                  )}
                >
                  {/* Category Pill Tag */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-slate-100 dark:bg-purple-950/40 text-slate-700 dark:text-purple-300 border border-slate-200/70 dark:border-purple-800/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
                    {feature.tag}
                  </div>

                  {/* Main Title */}
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.25]">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {feature.description}
                  </p>

                  {/* Small Rounded Container Items (Pill Tags) */}
                  <div className="pt-2">
                    <div className="flex flex-wrap gap-2">
                      {feature.pillTags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className={cn(
                            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-default hover:scale-105',
                            feature.themeColor === 'purple' &&
                              'bg-purple-50/80 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800/50 hover:bg-purple-100 dark:hover:bg-purple-900/60',
                            feature.themeColor === 'blue' &&
                              'bg-blue-50/80 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800/50 hover:bg-blue-100 dark:hover:bg-blue-900/60',
                            feature.themeColor === 'amber' &&
                              'bg-amber-50/80 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border-amber-200 dark:border-amber-800/50 hover:bg-amber-100 dark:hover:bg-amber-900/50',
                            feature.themeColor === 'rose' &&
                              'bg-rose-50/80 dark:bg-rose-950/50 text-rose-900 dark:text-rose-300 border-rose-200 dark:border-rose-800/50 hover:bg-rose-100 dark:hover:bg-rose-900/50'
                          )}
                        >
                          <span
                            className={cn(
                              'w-1.5 h-1.5 rounded-full',
                              feature.themeColor === 'purple' && 'bg-purple-500',
                              feature.themeColor === 'blue' && 'bg-blue-500',
                              feature.themeColor === 'amber' && 'bg-amber-500',
                              feature.themeColor === 'rose' && 'bg-rose-500'
                            )}
                          />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA link */}
                  {feature.ctaText && (
                    <div className="pt-3">
                      <a
                        href={feature.ctaLink || '#'}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 group transition-colors"
                      >
                        <span>{feature.ctaText}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Visual / Interactive Simulation Column */}
                <div
                  className={cn(
                    'lg:col-span-7',
                    isEven ? 'order-2 lg:order-1' : 'order-2 lg:order-2'
                  )}
                >
                  {/* ================= BLOCK 1: Memory & Compounding ================= */}
                  {feature.id === 'feature-memory' && (
                    <div className="relative p-5 sm:p-7 rounded-3xl bg-linear-to-br from-purple-50/80 via-white to-purple-50/30 dark:from-purple-950/30 dark:via-[#0F0C22] dark:to-purple-950/20 border border-purple-100 dark:border-purple-900/40 shadow-xl shadow-purple-500/5 space-y-4">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between border-b border-purple-100/80 dark:border-purple-900/40 pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                            <Brain className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {FEATURE_DEEP_DIVE_TEXT.memory.coreTitle}
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            </div>
                            <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                              {FEATURE_DEEP_DIVE_TEXT.memory.coreSubtitle}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-100/70 dark:bg-purple-950/70 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800/50">
                          {FEATURE_DEEP_DIVE_TEXT.memory.compoundingBadge}
                        </span>
                      </div>

                      {/* Memory Categories Selector */}
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {MEMORY_TABS.map(tab => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveMemoryTab(tab.id)}
                            className={cn(
                              'px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap',
                              activeMemoryTab === tab.id
                                ? 'bg-purple-600 text-white shadow-xs'
                                : 'bg-white dark:bg-[#161130] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-purple-900/30 hover:border-purple-300 dark:hover:border-purple-700/60'
                            )}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {/* Floating Memory Cards */}
                      <div className="space-y-2.5 pt-1">
                        {activeMemoryTab === 'prices' && (
                          <div className="p-3.5 rounded-xl bg-white dark:bg-[#140F2D] border border-purple-100/90 dark:border-purple-900/40 shadow-2xs space-y-2 transition-all">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                                {FEATURE_DEEP_DIVE_TEXT.memory.pricesTitle}
                              </span>
                              <span className="text-[10px] font-mono text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/70 px-2 py-0.5 rounded">
                                {FEATURE_DEEP_DIVE_TEXT.memory.pricesStatus}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              {FEATURE_DEEP_DIVE_TEXT.memory.pricesBody}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] text-slate-400 dark:text-slate-500 font-mono pt-1 border-t border-slate-100 dark:border-purple-900/30">
                              <span>{FEATURE_DEEP_DIVE_TEXT.memory.pricesSource}</span>
                              <span>•</span>
                              <span>{FEATURE_DEEP_DIVE_TEXT.memory.pricesConfidence}</span>
                            </div>
                          </div>
                        )}

                        {activeMemoryTab === 'policy' && (
                          <div className="p-3.5 rounded-xl bg-white dark:bg-[#140F2D] border border-purple-100/90 dark:border-purple-900/40 shadow-2xs space-y-2 transition-all">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <FileText className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                                {FEATURE_DEEP_DIVE_TEXT.memory.policyTitle}
                              </span>
                              <span className="text-[10px] font-mono text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/70 px-2 py-0.5 rounded">
                                {FEATURE_DEEP_DIVE_TEXT.memory.policyStatus}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              {FEATURE_DEEP_DIVE_TEXT.memory.policyBody}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] text-slate-400 dark:text-slate-500 font-mono pt-1 border-t border-slate-100 dark:border-purple-900/30">
                              <span>{FEATURE_DEEP_DIVE_TEXT.memory.policySource}</span>
                              <span>•</span>
                              <span>{FEATURE_DEEP_DIVE_TEXT.memory.policyDecay}</span>
                            </div>
                          </div>
                        )}

                        {activeMemoryTab === 'customer' && (
                          <div className="p-3.5 rounded-xl bg-white dark:bg-[#140F2D] border border-purple-100/90 dark:border-purple-900/40 shadow-2xs space-y-2 transition-all">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <Radio className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                                {FEATURE_DEEP_DIVE_TEXT.memory.customerTitle}
                              </span>
                              <span className="text-[10px] font-mono text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/70 px-2 py-0.5 rounded">
                                {FEATURE_DEEP_DIVE_TEXT.memory.customerStatus}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              {FEATURE_DEEP_DIVE_TEXT.memory.customerBody}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] text-slate-400 dark:text-slate-500 font-mono pt-1 border-t border-slate-100 dark:border-purple-900/30">
                              <span>{FEATURE_DEEP_DIVE_TEXT.memory.customerSource}</span>
                              <span>•</span>
                              <span>{FEATURE_DEEP_DIVE_TEXT.memory.customerVerified}</span>
                            </div>
                          </div>
                        )}

                        {/* Dreaming & Decay Status Banner */}
                        <div className="p-2.5 rounded-xl bg-purple-100/50 dark:bg-purple-950/40 border border-purple-200/60 dark:border-purple-900/40 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 text-purple-900 dark:text-purple-200 font-medium text-[11px]">
                            <Clock className="w-3.5 h-3.5 text-purple-700 dark:text-purple-400" />
                            <span>{FEATURE_DEEP_DIVE_TEXT.memory.dreamingBanner}</span>
                          </div>
                          <span className="text-[10px] font-mono text-purple-700 dark:text-purple-300 bg-white dark:bg-[#161130] px-2 py-0.5 rounded-md shadow-2xs border border-transparent dark:border-purple-900/30">
                            {FEATURE_DEEP_DIVE_TEXT.memory.dreamingWeight}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ================= BLOCK 2: Parallel Multi-Agent Swarm ================= */}
                  {feature.id === 'feature-swarm' && (
                    <div className="relative p-5 sm:p-7 rounded-3xl bg-linear-to-br from-blue-50/80 via-white to-indigo-50/30 dark:from-blue-950/30 dark:via-[#0B1026] dark:to-indigo-950/20 border border-blue-100 dark:border-blue-900/40 shadow-xl shadow-blue-500/5 space-y-4">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between border-b border-blue-100/80 dark:border-blue-900/40 pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                            <Workflow className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {FEATURE_DEEP_DIVE_TEXT.swarm.runTitle}
                              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                            </div>
                            <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                              {FEATURE_DEEP_DIVE_TEXT.swarm.runSubtitle}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setSwarmRunning(!swarmRunning)}
                          className="text-[10px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-100/70 dark:bg-blue-950/70 hover:bg-blue-200/80 dark:hover:bg-blue-900/70 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800/50 transition-colors cursor-pointer"
                        >
                          {swarmRunning
                            ? FEATURE_DEEP_DIVE_TEXT.swarm.liveLabel
                            : FEATURE_DEEP_DIVE_TEXT.swarm.pausedLabel}
                        </button>
                      </div>

                      {/* Parallel Streams List */}
                      <div className="space-y-2.5">
                        {/* Agent 1: Warehouse */}
                        <div className="p-3 rounded-xl bg-white dark:bg-[#111736] border border-blue-100 dark:border-blue-900/40 shadow-2xs flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                              <Bot className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white">
                                {FEATURE_DEEP_DIVE_TEXT.swarm.agent1Title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {FEATURE_DEEP_DIVE_TEXT.swarm.agent1Body}
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/50 px-2 py-0.5 rounded-full shrink-0">
                            <Check className="w-3 h-3 stroke-3" />
                            {FEATURE_DEEP_DIVE_TEXT.swarm.agent1Status}
                          </span>
                        </div>

                        {/* Agent 2: Courier Call */}
                        <div className="p-3 rounded-xl bg-white dark:bg-[#111736] border border-blue-200 dark:border-blue-900/40 shadow-2xs flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                              <Truck className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white">
                                {FEATURE_DEEP_DIVE_TEXT.swarm.agent2Title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {FEATURE_DEEP_DIVE_TEXT.swarm.agent2Body}
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200/60 dark:border-blue-800/50 px-2 py-0.5 rounded-full shrink-0">
                            <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-spin border border-t-transparent" />
                            {FEATURE_DEEP_DIVE_TEXT.swarm.agent2Status}
                          </span>
                        </div>

                        {/* Agent 3: Draft Reply */}
                        <div className="p-3 rounded-xl bg-white dark:bg-[#111736] border border-blue-100 dark:border-blue-900/40 shadow-2xs flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                              <Mail className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white">
                                {FEATURE_DEEP_DIVE_TEXT.swarm.agent3Title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {FEATURE_DEEP_DIVE_TEXT.swarm.agent3Body}
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/50 px-2 py-0.5 rounded-full shrink-0">
                            <Check className="w-3 h-3 stroke-3" />
                            {FEATURE_DEEP_DIVE_TEXT.swarm.agent3Status}
                          </span>
                        </div>
                      </div>

                      {/* Auto-escalation Safeguard */}
                      <div className="p-2.5 rounded-xl bg-blue-100/50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/40 flex items-center justify-between text-xs">
                        <span className="text-[11px] text-blue-950 dark:text-blue-200 font-medium flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                          {FEATURE_DEEP_DIVE_TEXT.swarm.escalationBanner}
                        </span>
                        <span className="text-[10px] font-mono text-blue-700 dark:text-blue-300 bg-white dark:bg-[#111736] px-2 py-0.5 rounded border border-transparent dark:border-blue-900/30">
                          {FEATURE_DEEP_DIVE_TEXT.swarm.escalationBadge}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* ================= BLOCK 3: Ask Anything (Omni Search) ================= */}
                  {feature.id === 'feature-assistant' && (
                    <div className="relative p-5 sm:p-7 rounded-3xl bg-linear-to-br from-amber-50/80 via-white to-orange-50/30 dark:from-amber-950/30 dark:via-[#161108] dark:to-orange-950/20 border border-amber-100 dark:border-amber-900/40 shadow-xl shadow-amber-500/5 space-y-4">
                      {/* Search Bar Input */}
                      <div className="relative">
                        <div className="flex items-center gap-2 p-2.5 sm:p-3 bg-white dark:bg-[#1C150A] rounded-2xl border border-amber-200 dark:border-amber-900/50 shadow-xs">
                          <Search className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                          <div className="flex-1 text-xs sm:text-sm font-semibold text-slate-900 dark:text-amber-100 truncate">
                            {SEARCH_QUERIES[activeSearchQuery].q}
                          </div>
                          <span className="text-[10px] font-mono text-amber-700 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-950/70 px-2 py-0.5 rounded-md border border-transparent dark:border-amber-900/30">
                            {FEATURE_DEEP_DIVE_TEXT.search.channelsBadge}
                          </span>
                        </div>
                      </div>

                      {/* Source Citation Badges */}
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="text-slate-400 dark:text-slate-500 font-medium">
                          {FEATURE_DEEP_DIVE_TEXT.search.verifiedSourcesLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1A140A] border border-slate-200 dark:border-amber-900/40 text-slate-700 dark:text-amber-200 font-medium">
                          {FEATURE_DEEP_DIVE_TEXT.search.sourceSlack}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1A140A] border border-slate-200 dark:border-amber-900/40 text-slate-700 dark:text-amber-200 font-medium">
                          {FEATURE_DEEP_DIVE_TEXT.search.sourcePostgres}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1A140A] border border-slate-200 dark:border-amber-900/40 text-slate-700 dark:text-amber-200 font-medium">
                          {FEATURE_DEEP_DIVE_TEXT.search.sourceZendesk}
                        </span>
                      </div>

                      {/* Results Table Drilldown */}
                      <div className="bg-white dark:bg-[#140F08] rounded-xl border border-amber-100 dark:border-amber-900/40 shadow-2xs overflow-hidden text-xs">
                        <div className="grid grid-cols-12 bg-amber-50/60 dark:bg-amber-950/40 p-2 text-[11px] font-bold text-amber-950 dark:text-amber-200 border-b border-amber-100 dark:border-amber-900/40">
                          <span className="col-span-3">
                            {FEATURE_DEEP_DIVE_TEXT.search.tableHeaderEntity}
                          </span>
                          <span className="col-span-3">
                            {FEATURE_DEEP_DIVE_TEXT.search.tableHeaderCustomer}
                          </span>
                          <span className="col-span-3">
                            {FEATURE_DEEP_DIVE_TEXT.search.tableHeaderStatus}
                          </span>
                          <span className="col-span-3 text-right">
                            {FEATURE_DEEP_DIVE_TEXT.search.tableHeaderAction}
                          </span>
                        </div>
                        {SEARCH_QUERIES[activeSearchQuery].results.map((res, i) => (
                          <div
                            key={i}
                            className="grid grid-cols-12 p-2.5 text-[11px] text-slate-600 dark:text-slate-400 border-b border-slate-50 dark:border-amber-950/40 items-center hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition-colors"
                          >
                            <span className="col-span-3 font-mono font-bold text-slate-900 dark:text-white">
                              {res.id}
                            </span>
                            <span className="col-span-3 font-semibold text-slate-800 dark:text-slate-200">
                              {res.customer}
                            </span>
                            <span className="col-span-3 text-amber-700 dark:text-amber-400 font-medium">
                              {res.delay} ({res.reason})
                            </span>
                            <div className="col-span-3 text-right">
                              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 rounded hover:bg-indigo-100 dark:hover:bg-indigo-900/60 cursor-pointer">
                                {FEATURE_DEEP_DIVE_TEXT.search.openStory}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Interactive Actions Toolbar */}
                      <div className="flex items-center justify-between pt-1 gap-2">
                        <button
                          onClick={() => setIsPinned(!isPinned)}
                          className={cn(
                            'flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer',
                            isPinned
                              ? 'bg-amber-600 text-white shadow-xs'
                              : 'bg-white dark:bg-[#1A140A] border border-slate-200 dark:border-amber-900/40 text-slate-700 dark:text-amber-200 hover:border-amber-300 dark:hover:border-amber-700/60'
                          )}
                        >
                          <Pin className="w-3 h-3" />
                          {isPinned
                            ? FEATURE_DEEP_DIVE_TEXT.search.pinnedActive
                            : FEATURE_DEEP_DIVE_TEXT.search.pinnedInactive}
                        </button>

                        <button
                          onClick={() => setAlertSet(!alertSet)}
                          className={cn(
                            'flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer',
                            alertSet
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-white dark:bg-[#1A140A] border border-slate-200 dark:border-amber-900/40 text-slate-700 dark:text-amber-200 hover:border-emerald-300 dark:hover:border-emerald-700/60'
                          )}
                        >
                          <Bell className="w-3 h-3" />
                          {alertSet
                            ? FEATURE_DEEP_DIVE_TEXT.search.alertActive
                            : FEATURE_DEEP_DIVE_TEXT.search.alertInactive}
                        </button>

                        <button
                          onClick={() => setActiveSearchQuery(activeSearchQuery === 0 ? 1 : 0)}
                          className="py-1.5 px-3 rounded-lg bg-amber-100 dark:bg-amber-950/70 hover:bg-amber-200 dark:hover:bg-amber-900/70 text-amber-900 dark:text-amber-200 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 border border-transparent dark:border-amber-900/40"
                        >
                          <Play className="w-3 h-3" />
                          {FEATURE_DEEP_DIVE_TEXT.search.nextPrompt}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ================= BLOCK 4: Governance & Autonomy Dial ================= */}
                  {feature.id === 'feature-governance' && (
                    <div className="relative p-5 sm:p-7 rounded-3xl bg-linear-to-br from-rose-50/80 via-white to-red-50/30 dark:from-rose-950/30 dark:via-[#1A0A10] dark:to-red-950/20 border border-rose-100 dark:border-rose-900/40 shadow-xl shadow-rose-500/5 space-y-4">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between border-b border-rose-100/80 dark:border-rose-900/40 pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-xs">
                            <ShieldAlert className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {FEATURE_DEEP_DIVE_TEXT.governance.gateTitle}
                              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                            </div>
                            <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                              {FEATURE_DEEP_DIVE_TEXT.governance.gateSubtitle}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-rose-700 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-950/70 px-2.5 py-1 rounded-full border border-rose-200 dark:border-rose-800/50">
                          {FEATURE_DEEP_DIVE_TEXT.governance.reviewBadge}
                        </span>
                      </div>

                      {/* Autonomy Dial Slider UI */}
                      <div className="p-3 rounded-xl bg-white dark:bg-[#180C12] border border-rose-100 dark:border-rose-900/40 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                            <Sliders className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                            {FEATURE_DEEP_DIVE_TEXT.governance.autonomyDialLabelPrefix}
                            {autonomyLevel}
                            {FEATURE_DEEP_DIVE_TEXT.governance.autonomyDialLabelSuffix}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/70 px-2 py-0.5 rounded">
                            {autonomyLevel === 1 && FEATURE_DEEP_DIVE_TEXT.governance.autonomyL1}
                            {autonomyLevel === 2 && FEATURE_DEEP_DIVE_TEXT.governance.autonomyL2}
                            {autonomyLevel === 3 && FEATURE_DEEP_DIVE_TEXT.governance.autonomyL3}
                            {autonomyLevel === 4 && FEATURE_DEEP_DIVE_TEXT.governance.autonomyL4}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5 pt-1">
                          {[1, 2, 3, 4].map(lvl => (
                            <button
                              key={lvl}
                              onClick={() => setAutonomyLevel(lvl)}
                              className={cn(
                                'py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer',
                                autonomyLevel === lvl
                                  ? 'bg-rose-600 text-white shadow-xs'
                                  : 'bg-slate-50 dark:bg-[#14090E] text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-rose-900/30 hover:bg-slate-100 dark:hover:bg-rose-950/40'
                              )}
                            >
                              {FEATURE_DEEP_DIVE_TEXT.governance.levelPrefix}
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Sign-off Action Item Card */}
                      <div className="p-3.5 rounded-xl bg-white dark:bg-[#180C12] border border-rose-100 dark:border-rose-900/40 shadow-2xs space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {FEATURE_DEEP_DIVE_TEXT.governance.refundTitle}
                          </span>
                          <span className="text-[10px] font-mono text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/70 px-2 py-0.5 rounded">
                            {FEATURE_DEEP_DIVE_TEXT.governance.refundStatus}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {FEATURE_DEEP_DIVE_TEXT.governance.refundBody}
                        </p>

                        {signOffStatus === 'pending' ? (
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => setSignOffStatus('approved')}
                              className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {FEATURE_DEEP_DIVE_TEXT.governance.signExecute}
                            </button>
                            <button
                              onClick={() => setSignOffStatus('rejected')}
                              className="py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-[#201018] hover:bg-slate-200 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-300 border border-transparent dark:border-rose-900/30 text-xs font-semibold transition-colors cursor-pointer"
                            >
                              {FEATURE_DEEP_DIVE_TEXT.governance.reject}
                            </button>
                          </div>
                        ) : signOffStatus === 'approved' ? (
                          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-200 text-xs flex items-center justify-between">
                            <span className="font-bold flex items-center gap-1.5">
                              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-3" />
                              {FEATURE_DEEP_DIVE_TEXT.governance.approvedLabel}
                            </span>
                            <button
                              onClick={() => setSignOffStatus('pending')}
                              className="text-[10px] text-emerald-700 dark:text-emerald-400 underline font-mono cursor-pointer"
                            >
                              {FEATURE_DEEP_DIVE_TEXT.governance.reset}
                            </button>
                          </div>
                        ) : (
                          <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800/50 text-rose-900 dark:text-rose-200 text-xs flex items-center justify-between">
                            <span className="font-bold">
                              {FEATURE_DEEP_DIVE_TEXT.governance.rejectedLabel}
                            </span>
                            <button
                              onClick={() => setSignOffStatus('pending')}
                              className="text-[10px] text-rose-700 dark:text-rose-400 underline font-mono cursor-pointer"
                            >
                              {FEATURE_DEEP_DIVE_TEXT.governance.reset}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Emergency Kill-Switch Bar */}
                      <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-red-950 dark:text-red-200 font-bold">
                          <OctagonAlert className="w-4 h-4 text-red-600 dark:text-red-400" />
                          <span>
                            {emergencyStopped
                              ? FEATURE_DEEP_DIVE_TEXT.governance.emergencyStopped
                              : FEATURE_DEEP_DIVE_TEXT.governance.emergencyIdle}
                          </span>
                        </div>
                        <button
                          onClick={() => setEmergencyStopped(!emergencyStopped)}
                          className={cn(
                            'px-3 py-1 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer',
                            emergencyStopped
                              ? 'bg-slate-800 text-white'
                              : 'bg-red-600 hover:bg-red-700 text-white'
                          )}
                        >
                          {emergencyStopped
                            ? FEATURE_DEEP_DIVE_TEXT.governance.resumeLabel
                            : FEATURE_DEEP_DIVE_TEXT.governance.stopLabel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
