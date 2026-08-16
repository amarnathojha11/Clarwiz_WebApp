import { useState, useEffect, useRef, useCallback } from 'react';

const TWO_PI = 2 * Math.PI;

/**
 * Safely normalizes an angle into the [0, 2π) range.
 */
function normalizeAngle(angle: number): number {
  return ((angle % TWO_PI) + TWO_PI) % TWO_PI;
}

/**
 * Drives the draggable, auto-rotating avatar carousel in the Implementation
 * section. Provides a 60fps/120fps hardware-accelerated continuous rotation loop
 * (requestAnimationFrame) and unified pointer/touch drag gestures.
 *
 * @param autoRotateSpeed radians-per-millisecond for the idle glide (default: 0.00022)
 * @param dragSensitivity radians of rotation per pixel dragged (default: 0.0045)
 */
export function useOrbitRotation(
  autoRotateSpeed: number = 0.00022,
  dragSensitivity: number = 0.0045
) {
  // Continuous rotation angle in radians [0, 2π)
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const angleRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  // Gentle, slow continuous auto-rotation loop
  useEffect(() => {
    const animateOrbit = (time: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }
      // Clamp delta to prevent sudden jumps on tab switch or screen wake
      const delta = Math.min(Math.max(time - lastTimeRef.current, 0), 64);
      lastTimeRef.current = time;

      if (!isDraggingRef.current) {
        // Slow down slightly on hover for better user experience
        const speed = isHoveredRef.current ? autoRotateSpeed * 0.4 : autoRotateSpeed;
        const nextAngle = normalizeAngle(angleRef.current + delta * speed);
        angleRef.current = nextAngle;
        setRotationAngle(nextAngle);
      }

      animationFrameRef.current = requestAnimationFrame(animateOrbit);
    };

    animationFrameRef.current = requestAnimationFrame(animateOrbit);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [autoRotateSpeed]);

  // Drag handlers for pointer and touch events
  const handleDragStart = useCallback((clientX: number) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = clientX;
    startAngleRef.current = angleRef.current;
  }, []);

  const handleDragMove = useCallback(
    (clientX: number) => {
      if (!isDraggingRef.current) return;
      const diffX = clientX - startXRef.current;
      const nextAngle = normalizeAngle(startAngleRef.current - diffX * dragSensitivity);
      angleRef.current = nextAngle;
      setRotationAngle(nextAngle);
    },
    [dragSensitivity]
  );

  const handleDragEnd = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
    lastTimeRef.current = null; // Reset timing so resuming glide is seamless
  }, []);

  return {
    rotationAngle,
    isDragging,
    isHovered,
    setIsHovered,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  };
}

