import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Drives the draggable, auto-rotating avatar carousel in the Implementation
 * section. Owns the continuous rotation loop (requestAnimationFrame) and the
 * pointer/touch drag gesture, exposing the current angle plus drag handlers.
 *
 * @param autoRotateSpeed radians-per-millisecond for the idle glide
 * @param dragSensitivity radians of rotation per pixel dragged
 */
export function useOrbitRotation(
  autoRotateSpeed: number = 0.00022,
  dragSensitivity: number = 0.005
) {
  // Continuous rotation angle in radians
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  // Gentle, slow continuous auto-rotation loop
  useEffect(() => {
    let lastTime = performance.now();

    const animateOrbit = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isDraggingRef.current) {
        // Slow and smooth gentle glide
        setRotationAngle(prev => (prev + delta * autoRotateSpeed) % (2 * Math.PI));
      }

      animationFrameRef.current = requestAnimationFrame(animateOrbit);
    };

    animationFrameRef.current = requestAnimationFrame(animateOrbit);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [autoRotateSpeed]);

  // Drag handlers for mouse and touch
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    startXRef.current = clientX;
    startAngleRef.current = rotationAngle;
  };

  const handleDragMove = useCallback(
    (clientX: number) => {
      if (!isDraggingRef.current) return;
      const diffX = clientX - startXRef.current;
      setRotationAngle(startAngleRef.current - diffX * dragSensitivity);
    },
    [dragSensitivity]
  );

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return {
    rotationAngle,
    isDragging,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  };
}
