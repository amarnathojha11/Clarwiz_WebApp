import { useState, useEffect } from 'react';

export function useCounterAnimation(
  endValue: number,
  durationMs: number = 1500,
  startOnMount: boolean = true
) {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    if (!startOnMount) return;

    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / durationMs, 1);

      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * endValue));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [endValue, durationMs, startOnMount]);

  return count;
}
