"use client";

import React, { useEffect, useRef, useCallback, memo } from "react";
import { cn } from "@/lib/utils";

interface WavePatternProps {
  className?: string;
  strokeColor?: string;
  waveAmplitude?: number;
  waveLength?: number;
  rowSpacing?: number;
  lineWidth?: number;
  interactive?: boolean;
  speed?: number;
  fadeEdges?: boolean;
  opacity?: number;
}

const WavePattern: React.FC<WavePatternProps> = ({
  className,
  strokeColor = "220, 220, 220",
  waveAmplitude = 8,
  waveLength = 90,
  rowSpacing = 16,
  lineWidth = 1,
  interactive = true,
  speed = 0.015,
  fadeEdges = false,
  opacity = 0.07,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const animationFrameId = useRef<number | undefined>(undefined);
  const isInteracting = useRef(false);
  const idleTimerId = useRef<NodeJS.Timeout | undefined>(undefined);
  const phaseRef = useRef(0);

  // Mark interaction active and restart idle timer
  const markActive = useCallback(() => {
    isInteracting.current = true;
    clearTimeout(idleTimerId.current);
    idleTimerId.current = setTimeout(() => {
      isInteracting.current = false;
      mousePos.current = { x: -1000, y: -1000 };
    }, 1500);
  }, []);

  const handlePointerLeave = useCallback(() => {
    mousePos.current = { x: -1000, y: -1000 };
    isInteracting.current = false;
    clearTimeout(idleTimerId.current);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let dpr = 1;
    let cssWidth = 0;
    let cssHeight = 0;

    let lastWidth = 0;
    let lastHeight = 0;

    const setCanvasSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const newWidth = canvas.clientWidth || window.innerWidth;
      const isTouch = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
      let newHeight = canvas.clientHeight || window.innerHeight;
      if (isTouch) {
        newHeight = Math.max(newHeight, window.innerHeight);
      }

      // Ignore minor vertical height fluctuations caused by mobile address bars collapsing/expanding
      if (lastWidth === newWidth && Math.abs(newHeight - lastHeight) < 140) {
        return;
      }

      cssWidth = newWidth;
      cssHeight = newHeight;
      lastWidth = newWidth;
      lastHeight = newHeight;

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    let resizeTimeout: NodeJS.Timeout;
    const throttledResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setCanvasSize();
        drawStaticFrame(); // Redraw static frame after resize
      }, 100);
    };

    window.addEventListener("resize", throttledResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        setCanvasSize();
        drawStaticFrame();
      });
      resizeObserver.observe(canvas);
    }

    // Draw a single static frame (no animation, no interaction physics)
    const drawStaticFrame = () => {
      const width = cssWidth || canvas.clientWidth || window.innerWidth;
      const height = cssHeight || canvas.clientHeight || window.innerHeight;
      ctx.clearRect(0, 0, width, height);
      const isMobile = width < 640;
      const xStep = isMobile ? 16 : 12;
      const currentSpacing = isMobile ? rowSpacing * 0.76 : rowSpacing;
      const rows = Math.ceil(height / currentSpacing) + 2;
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = `rgba(${strokeColor}, ${opacity})`;
      ctx.beginPath();
      for (let row = -1; row < rows; row++) {
        const baseY = row * currentSpacing;
        let firstPoint = true;
        for (let x = -20; x <= width + 20; x += xStep) {
          const y = baseY + Math.sin((x / waveLength) * (Math.PI * 2) + phaseRef.current + row * 0.15) * waveAmplitude;
          if (firstPoint) {
            ctx.moveTo(x, y);
            firstPoint = false;
          } else {
            ctx.lineTo(x, y);
          }
        }
      }
      ctx.stroke();
    };

    // Animated frame with interaction physics — only runs during active interaction
    const drawAnimatedFrame = () => {
      const width = cssWidth || canvas.clientWidth || window.innerWidth;
      const height = cssHeight || canvas.clientHeight || window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      phaseRef.current += speed;

      const isMobile = width < 640;
      const xStep = isMobile ? 16 : 12;
      const currentSpacing = isMobile ? rowSpacing * 0.76 : rowSpacing;
      const currentAmplitude = isMobile ? waveAmplitude * 0.75 : waveAmplitude;
      const rows = Math.ceil(height / currentSpacing) + 2;

      ctx.lineWidth = lineWidth;

      const mouseX = mousePos.current.x;
      const mouseY = mousePos.current.y;
      const maxDistance = isMobile ? 140 : 200;
      const maxDistanceSq = maxDistance * maxDistance;

      if (!fadeEdges) {
        ctx.strokeStyle = `rgba(${strokeColor}, ${opacity})`;
        ctx.beginPath();

        for (let row = -1; row < rows; row++) {
          const baseY = row * currentSpacing;
          let firstPoint = true;

          for (let x = -20; x <= width + 20; x += xStep) {
            let y = baseY + Math.sin((x / waveLength) * (Math.PI * 2) + phaseRef.current + row * 0.15) * currentAmplitude;

            if (interactive && mouseX > -500) {
              const dx = x - mouseX;
              const dy = y - mouseY;
              const distSq = dx * dx + dy * dy;

              if (distSq < maxDistanceSq) {
                const dist = Math.sqrt(distSq);
                const force = Math.cos((dist / maxDistance) * (Math.PI / 2));
                const pushMultiplier = isMobile ? 0 : 24;
                const pushY = (dy / (dist || 1)) * force * pushMultiplier;
                y += pushY;
              }
            }

            if (firstPoint) {
              ctx.moveTo(x, y);
              firstPoint = false;
            } else {
              ctx.lineTo(x, y);
            }
          }
        }

        ctx.stroke();
      } else {
        for (let row = -1; row < rows; row++) {
          const baseY = row * currentSpacing;
          let lineAlpha = opacity;
          const verticalProgress = baseY / height;
          if (verticalProgress < 0.15) {
            lineAlpha *= verticalProgress / 0.15;
          } else if (verticalProgress > 0.85) {
            lineAlpha *= (1 - verticalProgress) / 0.15;
          }

          ctx.strokeStyle = `rgba(${strokeColor}, ${lineAlpha.toFixed(3)})`;
          ctx.beginPath();

          let firstPoint = true;

          for (let x = -20; x <= width + 20; x += xStep) {
            let y = baseY + Math.sin((x / waveLength) * (Math.PI * 2) + phaseRef.current + row * 0.15) * currentAmplitude;

            if (interactive && mouseX > -500) {
              const dx = x - mouseX;
              const dy = y - mouseY;
              const distSq = dx * dx + dy * dy;

              if (distSq < maxDistanceSq) {
                const dist = Math.sqrt(distSq);
                const force = Math.cos((dist / maxDistance) * (Math.PI / 2));
                const pushMultiplier = isMobile ? 0 : 24;
                const pushY = (dy / (dist || 1)) * force * pushMultiplier;
                y += pushY;
              }
            }

            if (firstPoint) {
              ctx.moveTo(x, y);
              firstPoint = false;
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.stroke();
        }
      }
    };

    // Main loop: only animates when interacting, draws static when idle
    const loop = () => {
      if (isInteracting.current) {
        drawAnimatedFrame();
        animationFrameId.current = requestAnimationFrame(loop);
      } else {
        // Interaction ended — draw one clean static frame and stop
        drawStaticFrame();
        animationFrameId.current = undefined;
      }
    };

    // Pointer move listener for desktop and mobile physics
    const onPointerMove = (e: PointerEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      markActive();
      if (animationFrameId.current === undefined) {
        animationFrameId.current = requestAnimationFrame(loop);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        markActive();
        if (animationFrameId.current === undefined) {
          animationFrameId.current = requestAnimationFrame(loop);
        }
      }
    };

    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchstart", onTouchMove, { passive: true });
    }

    // Draw initial static frame immediately — no RAF needed
    drawStaticFrame();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId.current) {
          cancelAnimationFrame(animationFrameId.current);
          animationFrameId.current = undefined;
        }
      } else {
        drawStaticFrame();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      clearTimeout(idleTimerId.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", throttledResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchstart", onTouchMove);
      }
    };
  }, [
    strokeColor,
    waveAmplitude,
    waveLength,
    rowSpacing,
    lineWidth,
    interactive,
    speed,
    fadeEdges,
    opacity,
    handlePointerLeave,
    markActive,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("fixed inset-0 w-full h-full pointer-events-none z-0", className)}
      style={{
        width: "100%",
        height: "100%",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    />
  );
};

export const WavePatternMemoized = memo(WavePattern);
export { WavePatternMemoized as WavePattern };
