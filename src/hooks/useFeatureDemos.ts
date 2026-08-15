import { useState } from 'react';
import type { MemoryTabId, SignOffStatus } from '../types/featureDemo.types';

/**
 * Owns the interactive state for the four demo mockups in the
 * FeatureDeepDive section (Memory, Swarm, Omni Search, Governance), keeping
 * the section component itself presentational.
 */
export function useFeatureDemos() {
  // Block 1 — Memory
  const [activeMemoryTab, setActiveMemoryTab] = useState<MemoryTabId>('prices');

  // Block 2 — Parallel Swarm
  const [swarmRunning, setSwarmRunning] = useState(true);

  // Block 3 — Omni Search
  const [activeSearchQuery, setActiveSearchQuery] = useState(0);
  const [isPinned, setIsPinned] = useState(false);
  const [alertSet, setAlertSet] = useState(false);

  // Block 4 — Governance & Autonomy
  const [autonomyLevel, setAutonomyLevel] = useState(3);
  const [signOffStatus, setSignOffStatus] = useState<SignOffStatus>('pending');
  const [emergencyStopped, setEmergencyStopped] = useState(false);

  return {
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
  };
}
