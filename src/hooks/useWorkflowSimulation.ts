import { useState, useEffect, useCallback } from 'react';

export interface SimulationStep {
  id: string;
  title: string;
  agent: string;
  status: 'idle' | 'running' | 'completed';
  durationMs: number;
  log: string;
  latency: string;
}

export function useWorkflowSimulation(initialSteps: SimulationStep[], autoPlay: boolean = true) {
  const [steps, setSteps] = useState<SimulationStep[]>(initialSteps);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay);
  const [overallProgress, setOverallProgress] = useState<number>(0);

  const resetSimulation = useCallback(() => {
    setSteps(
      initialSteps.map((s, idx) => ({
        ...s,
        status: idx === 0 ? 'running' : 'idle',
      }))
    );
    setCurrentStepIndex(0);
    setOverallProgress(10);
    setIsPlaying(true);
  }, [initialSteps]);

  useEffect(() => {
    if (!isPlaying) return;

    const currentStep = steps[currentStepIndex];
    if (!currentStep) {
      const resetTimeout = setTimeout(() => {
        resetSimulation();
      }, 3500);
      return () => clearTimeout(resetTimeout);
    }

    const timer = setTimeout(() => {
      setSteps(prev =>
        prev.map((step, idx) => {
          if (idx === currentStepIndex) return { ...step, status: 'completed' };
          if (idx === currentStepIndex + 1) return { ...step, status: 'running' };
          return step;
        })
      );

      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      setOverallProgress(Math.min(100, Math.round(((nextIndex + 1) / steps.length) * 100)));
    }, currentStep.durationMs || 1800);

    return () => clearTimeout(timer);
  }, [currentStepIndex, isPlaying, steps, resetSimulation]);

  return {
    steps,
    currentStepIndex,
    isPlaying,
    overallProgress,
    togglePlay: () => setIsPlaying(prev => !prev),
    resetSimulation,
  };
}
