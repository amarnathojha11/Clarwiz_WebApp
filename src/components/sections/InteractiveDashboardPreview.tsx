import { useState } from 'react';
import { useWorkflowSimulation } from '../../hooks/useWorkflowSimulation';
import {
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  Clock,
  Terminal,
  Layers,
  Database,
  Search,
  Check,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { DEFAULT_SIM_STEPS } from '../../constants/simulationSteps';
import { DASHBOARD_PREVIEW_TEXT } from '../../constants/text/interactiveDashboardPreview';

export function InteractiveDashboardPreview() {
  const { steps, currentStepIndex, isPlaying, overallProgress, togglePlay, resetSimulation } =
    useWorkflowSimulation(DEFAULT_SIM_STEPS, true);

  const [activeTab, setActiveTab] = useState<'flow' | 'logs' | 'output'>('flow');

  return (
    <div className="relative mx-auto max-w-5xl w-full">
      {/* Outer subtle blue/indigo gradient frame matching Figma */}
      <div className="p-2 sm:p-2.5 rounded-2xl bg-linear-to-b from-indigo-300/30 via-blue-200/10 to-indigo-500/15 dark:from-indigo-950/40 dark:via-purple-950/20 dark:to-indigo-900/30 shadow-[0_15px_40px_-15px_rgba(79,70,229,0.15)] border border-indigo-100 dark:border-purple-900/40">
        <div className="bg-white dark:bg-[#0D0A1C] rounded-xl border border-slate-200/90 dark:border-purple-900/40 shadow-2xs overflow-hidden text-slate-800 dark:text-slate-200 text-left transition-colors">
          {/* Top Window Bar */}
          <div className="flex items-center justify-between px-3.5 sm:px-4 py-2.5 border-b border-slate-100 dark:border-purple-900/40 bg-slate-50/70 dark:bg-[#120E26]">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block" />
              </div>
              <div className="h-3 w-px bg-slate-200 dark:bg-purple-900/50 ml-1" />
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{DASHBOARD_PREVIEW_TEXT.workflowTitle}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>{DASHBOARD_PREVIEW_TEXT.active}</span>
              </span>
              <button
                onClick={togglePlay}
                className="p-1 rounded text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-purple-950/40 transition-colors cursor-pointer"
                title={isPlaying ? DASHBOARD_PREVIEW_TEXT.pause : DASHBOARD_PREVIEW_TEXT.play}
              >
                {isPlaying ? <Clock className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={resetSimulation}
                className="p-1 rounded text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-purple-950/40 transition-colors cursor-pointer"
                title={DASHBOARD_PREVIEW_TEXT.reset}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Body: Left Sidebar, Center Workflow Execution, Right Panel */}
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-purple-900/40">
            {/* Left Column: Active Agents */}
            <div className="md:col-span-3 p-3.5 bg-slate-50/40 dark:bg-[#0F0C22] space-y-2.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {DASHBOARD_PREVIEW_TEXT.activeAgents}
              </div>
              <div className="space-y-1.5">
                {[
                  {
                    name: DASHBOARD_PREVIEW_TEXT.agentPlannerName,
                    role: DASHBOARD_PREVIEW_TEXT.agentPlannerRole,
                    icon: Layers,
                  },
                  {
                    name: DASHBOARD_PREVIEW_TEXT.agentResearchName,
                    role: DASHBOARD_PREVIEW_TEXT.agentResearchRole,
                    icon: Search,
                  },
                  {
                    name: DASHBOARD_PREVIEW_TEXT.agentSynthesisName,
                    role: DASHBOARD_PREVIEW_TEXT.agentSynthesisRole,
                    icon: Database,
                  },
                ].map((agent, i) => {
                  const Icon = agent.icon;
                  const isCurrent = steps[currentStepIndex]?.agent.includes(
                    agent.name.replace('Clarwiz ', '')
                  );

                  return (
                    <div
                      key={i}
                      className={cn(
                        'p-2 rounded-lg border text-xs transition-all flex items-center gap-2',
                        isCurrent
                          ? 'bg-indigo-50/80 dark:bg-indigo-950/70 border-indigo-200 dark:border-indigo-700/50 text-indigo-950 dark:text-indigo-200 font-semibold shadow-2xs'
                          : 'bg-white dark:bg-[#161130] border-slate-100 dark:border-purple-900/30 text-slate-600 dark:text-slate-300'
                      )}
                    >
                      <div
                        className={cn(
                          'p-1.5 rounded-md',
                          isCurrent
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-[#201844] text-slate-500 dark:text-slate-400'
                        )}
                      >
                        <Icon className="w-3 h-3" />
                      </div>
                      <div className="truncate">
                        <div className="font-semibold truncate text-[11px] text-slate-900 dark:text-slate-100">{agent.name}</div>
                        <div className="text-[9px] text-slate-400 dark:text-slate-500">{agent.role}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Progress */}
              <div className="pt-2 border-t border-slate-100 dark:border-purple-900/40 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  <span>{DASHBOARD_PREVIEW_TEXT.executionProgress}</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{overallProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Center Column: Execution Steps */}
            <div className="md:col-span-6 p-3.5 sm:p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-purple-900/40 pb-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab('flow')}
                    className={cn(
                      'text-xs font-semibold px-2 py-0.5 rounded transition-colors cursor-pointer',
                      activeTab === 'flow'
                        ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    )}
                  >
                    {DASHBOARD_PREVIEW_TEXT.tabActionSequence}
                  </button>
                  <button
                    onClick={() => setActiveTab('logs')}
                    className={cn(
                      'text-xs font-semibold px-2 py-0.5 rounded transition-colors cursor-pointer',
                      activeTab === 'logs'
                        ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    )}
                  >
                    {DASHBOARD_PREVIEW_TEXT.tabReasoningLogs}
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                  {DASHBOARD_PREVIEW_TEXT.socCompliance}
                </span>
              </div>

              {activeTab === 'flow' && (
                <div className="space-y-2">
                  {steps.map((step, idx) => {
                    const isDone = step.status === 'completed';
                    const isRunning = step.status === 'running';

                    return (
                      <div
                        key={step.id}
                        className={cn(
                          'p-2.5 rounded-lg border text-xs transition-all',
                          isRunning
                            ? 'bg-indigo-50/50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-700/50 shadow-2xs'
                            : isDone
                              ? 'bg-slate-50/50 dark:bg-[#15112E] border-slate-100 dark:border-purple-900/30 text-slate-700 dark:text-slate-300'
                              : 'bg-white dark:bg-[#120E28] border-slate-100 dark:border-purple-900/20 opacity-50'
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 flex-1 min-w-0">
                            <div className="mt-0.5 shrink-0">
                              {isDone ? (
                                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                                  <Check className="w-2 h-2 stroke-3" />
                                </div>
                              ) : isRunning ? (
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-indigo-600 dark:border-indigo-400 border-t-transparent animate-spin" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-slate-900 dark:text-white text-[11px] truncate">
                                {idx + 1}. {step.title}
                              </div>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed break-words">
                                {step.log}
                              </p>
                            </div>
                          </div>
                          <span
                            className={cn(
                              'text-[9px] font-medium px-1.5 py-0.2 rounded shrink-0',
                              isDone
                                ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40'
                                : isRunning
                                  ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            )}
                          >
                            {isDone
                              ? DASHBOARD_PREVIEW_TEXT.statusDone
                              : isRunning
                                ? DASHBOARD_PREVIEW_TEXT.statusRunning
                                : DASHBOARD_PREVIEW_TEXT.statusQueued}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'logs' && (
                <div className="p-2.5 bg-slate-950 dark:bg-[#060410] rounded-lg font-mono text-[10px] text-slate-300 space-y-1 h-48 overflow-y-auto no-scrollbar border border-slate-800 dark:border-purple-950">
                  <div className="text-emerald-400">{DASHBOARD_PREVIEW_TEXT.log1}</div>
                  <div className="text-indigo-300">{DASHBOARD_PREVIEW_TEXT.log2}</div>
                  <div className="text-slate-400">{DASHBOARD_PREVIEW_TEXT.log3}</div>
                  <div className="text-emerald-400">{DASHBOARD_PREVIEW_TEXT.log4}</div>
                  <div className="text-indigo-300">{DASHBOARD_PREVIEW_TEXT.log5}</div>
                </div>
              )}
            </div>

            {/* Right Column: Generated Output */}
            <div className="md:col-span-3 p-3.5 bg-slate-50/40 dark:bg-[#0F0C22] space-y-2.5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                  {DASHBOARD_PREVIEW_TEXT.generatedOutput}
                </div>
                <div className="p-2.5 rounded-lg bg-white dark:bg-[#161130] border border-slate-200/80 dark:border-purple-900/40 shadow-2xs space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900 dark:text-white">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    <span>{DASHBOARD_PREVIEW_TEXT.outputFileName}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {DASHBOARD_PREVIEW_TEXT.outputSummary}
                  </p>
                  <div className="pt-1.5 border-t border-slate-100 dark:border-purple-900/40 flex items-center justify-between text-[9px] text-slate-400 dark:text-slate-500 font-mono">
                    <span>{DASHBOARD_PREVIEW_TEXT.wordCount}</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold cursor-pointer">
                      {DASHBOARD_PREVIEW_TEXT.openInNotion}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/40 text-[10px] text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{DASHBOARD_PREVIEW_TEXT.zeroOversight}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
