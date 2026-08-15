import { useState } from 'react';
import { Container } from '../common/Container';
import { USE_CASES_DATA } from '../../constants/workflows';
import {
  Activity,
  Check,
  ArrowRight,
  Sparkles,
  Bot,
  CheckCircle2,
  TrendingUp,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { DARK_WORKFLOW_TEXT } from '../../constants/text/darkWorkflowShowcaseSection';

export function DarkWorkflowShowcaseSection() {
  const [selectedUseCaseId, setSelectedUseCaseId] = useState<string>('lead-qualification');

  const currentUseCase = USE_CASES_DATA.find(u => u.id === selectedUseCaseId) || USE_CASES_DATA[0];

  return (
    <section
      id="use-cases"
      className="py-12 sm:py-16 lg:py-20 bg-[#0A0817] text-slate-100 relative overflow-hidden"
    >
      <Container size="lg" className="relative z-10">
        {/* Section Header matching Figma Design */}
        <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-2 mb-2.5 sm:mb-3">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 select-none">
              {DARK_WORKFLOW_TEXT.eyebrow}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight leading-[1.2]">
            {DARK_WORKFLOW_TEXT.headingLine1}
            <span className="block font-normal text-slate-400 mt-1 sm:mt-1.5">
              {DARK_WORKFLOW_TEXT.headingLine2}
            </span>
          </h2>
        </div>

        {/* 8 Use Case Filter Tabs (Clean Open Pill Buttons) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-5xl mx-auto mb-8 sm:mb-10">
          {USE_CASES_DATA.map(useCase => {
            const isActive = useCase.id === selectedUseCaseId;
            return (
              <button
                key={useCase.id}
                onClick={() => setSelectedUseCaseId(useCase.id)}
                className={cn(
                  'px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm transition-all duration-150 cursor-pointer font-medium select-none',
                  isActive
                    ? 'bg-white text-slate-950 font-bold'
                    : 'bg-[#151228] border border-purple-900/40 text-slate-300 hover:text-white hover:bg-[#201B3E] hover:border-purple-700/60'
                )}
              >
                {useCase.name}
              </button>
            );
          })}
        </div>

        {/* Dashboard Mockup Wrapper - Clean, crisp, no heavy outer shadows */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Dashboard Window Container */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#0D0A1C] border border-purple-800/40 overflow-hidden transition-all duration-200">
            {/* macOS Window Title Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#120E26] border-b border-purple-900/40">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-[11px] font-mono text-slate-400 hidden sm:inline">
                  {DARK_WORKFLOW_TEXT.windowWorkspacePrefix}
                  {currentUseCase.id}
                  {DARK_WORKFLOW_TEXT.windowWorkspaceSuffix}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {DARK_WORKFLOW_TEXT.swarmEngineStatus}
                </span>
              </div>
            </div>

            {/* Content Area Inside Window */}
            <div className="p-4 sm:p-7 lg:p-8 space-y-6">
              {/* Top Banner inside Dashboard */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-purple-900/30">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-300 bg-purple-950/90 border border-purple-700/60 px-3 py-1 rounded-full uppercase tracking-wider">
                      <Sparkles className="w-3 h-3 text-purple-400" />
                      {currentUseCase.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
                      {DARK_WORKFLOW_TEXT.channelLabelPrefix}
                      {currentUseCase.channel}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white tracking-tight">
                    {currentUseCase.headline}
                  </h3>
                </div>

                {/* KPI Metrics */}
                <div className="flex items-center gap-2.5 shrink-0 overflow-x-auto pb-1 no-scrollbar">
                  {currentUseCase.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="bg-[#15112B] border border-purple-900/40 rounded-xl px-4 py-2 text-center shrink-0 min-w-23.75 shadow-sm"
                    >
                      <div className="text-sm sm:base font-bold text-purple-300 font-mono">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Split-View: Left Customer Signal & Right Autonomous Swarm */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Context & Signal Extraction */}
                <div className="lg:col-span-5 space-y-4">
                  {/* Inbound Customer Card */}
                  <div className="p-3.5 sm:p-5 rounded-2xl bg-[#141029]/90 border border-purple-900/30 space-y-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-purple-900/70 border border-purple-600/50 text-purple-200 flex items-center justify-center text-sm font-bold shadow-xs">
                          {currentUseCase.channelIcon}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-white">
                            {currentUseCase.customerName}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {currentUseCase.customerCompany}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-purple-300 bg-purple-950 border border-purple-800 px-2.5 py-0.5 rounded-full">
                        {DARK_WORKFLOW_TEXT.inboundPayload}
                      </span>
                    </div>

                    {/* Customer Message Quote */}
                    <div className="p-3.5 rounded-xl bg-[#090714] border border-purple-950 text-xs text-slate-300 italic leading-relaxed">
                      "{currentUseCase.inboundMessage}"
                    </div>

                    {/* Extracted Structured Signals Grid */}
                    <div className="space-y-2 pt-1">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                        <span>{DARK_WORKFLOW_TEXT.autonomousSignals}</span>
                        <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> {DARK_WORKFLOW_TEXT.groundedTruth}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {currentUseCase.extractedSignals.map((signal, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-2.5 rounded-lg bg-[#0B0918] border border-purple-950 text-[11px]"
                          >
                            <div className="text-[10px] text-slate-400 font-medium">
                              {signal.label}
                            </div>
                            <div className="text-slate-200 font-semibold font-mono text-[11px] truncate flex items-center gap-1 mt-0.5">
                              <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                              {signal.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Output Resolution Box */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-purple-950/70 via-[#16122E] to-[#120E28] border border-purple-700/50 space-y-2 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-purple-200 flex items-center gap-1.5 min-w-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="break-words">{currentUseCase.outputPreview.title}</span>
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60 shrink-0 whitespace-nowrap">
                        {DARK_WORKFLOW_TEXT.executed}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentUseCase.outputPreview.content}
                    </p>
                    <div className="pt-2 border-t border-purple-900/40 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                      <span>{currentUseCase.outputPreview.actionDone}</span>
                      <span className="text-purple-300 font-semibold">
                        {DARK_WORKFLOW_TEXT.fullyAutonomous}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Multi-Agent Execution Stream */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-3.5 sm:p-5 rounded-2xl bg-[#141029]/90 border border-purple-900/30 space-y-3.5 shadow-sm">
                    {/* Header: Live Swarm Execution Timeline */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-900/30 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-purple-600 text-white flex items-center justify-center shrink-0">
                          <Activity className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-white">
                          {DARK_WORKFLOW_TEXT.liveSwarmTimeline}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-purple-300 bg-purple-950 border border-purple-800 px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0 whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                        {DARK_WORKFLOW_TEXT.parallelExecution}
                      </span>
                    </div>

                    {/* Step-by-step agents stream */}
                    <div className="space-y-2.5">
                      {currentUseCase.steps.map((step, stepIdx) => (
                        <div
                          key={stepIdx}
                          className="p-3 sm:p-3.5 rounded-xl bg-[#0B0819] border border-purple-950 text-xs hover:border-purple-800/70 transition-colors"
                        >
                          <div className="flex items-start gap-2.5 sm:gap-3">
                            <div className="w-7 h-7 rounded-lg bg-[#191533] border border-purple-800/60 text-purple-300 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                              <Bot className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1 min-w-0 space-y-1.5">
                              {/* Header: Agent Name, Role and Status Badge */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 min-w-0">
                                  <span className="font-bold text-white text-xs">
                                    {step.agent}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-mono">
                                    ({step.role})
                                  </span>
                                </div>

                                <div className="self-start sm:self-auto shrink-0">
                                  {step.status === 'verified' ? (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-2xs">
                                      <Check className="w-2.5 h-2.5 stroke-3" />{' '}
                                      {DARK_WORKFLOW_TEXT.verified}
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-purple-300 bg-purple-950/70 border border-purple-800/60 px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-2xs">
                                      <Check className="w-2.5 h-2.5 stroke-3" />{' '}
                                      {DARK_WORKFLOW_TEXT.done}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <p className="text-slate-300 text-[11px] leading-relaxed break-words">
                                {step.action}
                              </p>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-slate-500 font-mono pt-0.5">
                                <span>
                                  {DARK_WORKFLOW_TEXT.systemPrefix}
                                  <strong className="text-purple-300 font-semibold">
                                    {step.system}
                                  </strong>
                                </span>
                                <span>•</span>
                                <span>
                                  {DARK_WORKFLOW_TEXT.latencyPrefix}
                                  {step.latency}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Telemetry Footer */}
                    <div className="pt-2 border-t border-purple-900/30 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>
                          {DARK_WORKFLOW_TEXT.executionSpeedLabel}
                          <strong>{DARK_WORKFLOW_TEXT.executionSpeedValue}</strong>
                        </span>
                      </div>
                      <span className="text-purple-400 font-mono text-[10px] font-bold flex items-center gap-1">
                        <Terminal className="w-3 h-3" /> {DARK_WORKFLOW_TEXT.clarwizSwarmCore}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA: Learn more with arrow matching user specification */}
        <div className="mt-8 sm:mt-10 text-center">
          <a
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-purple-400 hover:text-purple-300 transition-colors group cursor-pointer"
          >
            <span>{DARK_WORKFLOW_TEXT.learnMore}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Container>
    </section>
  );
}
