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
    const isTouchDevice = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);

    const setCanvasSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const newWidth = window.innerWidth;
      
      // On touch devices lock to maximum screen dimension so URL bar collapsing never shifts wave pattern
      const newHeight = isTouchDevice
        ? Math.max(window.innerHeight, (window.screen && (window.screen.availHeight || window.screen.height)) || 900)
        : window.innerHeight;

      // Lock vertically on mobile: ignore height changes if width hasn't changed
      if (isTouchDevice && lastWidth === newWidth && lastHeight > 0) {
        return;
      }

      cssWidth = newWidth;
      cssHeight = newHeight;
      lastWidth = newWidth;
      lastHeight = newHeight;

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);

      // Lock CSS dimensions directly to prevent browser dynamic stretching or squashing
      canvas.style.position = "fixed";
      canvas.style.top = "0px";
      canvas.style.left = "0px";
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    let resizeTimeout: NodeJS.Timeout;
    const throttledResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const currentWidth = window.innerWidth;
        // On mobile/touch devices, ignore any resize where width didn't change (iOS URL bar collapse/expand)
        if (isTouchDevice && lastWidth === currentWidth && lastHeight > 0) {
          return;
        }
        setCanvasSize();
        drawStaticFrame(); // Redraw static frame after resize
      }, 150);
    };

    window.addEventListener("resize", throttledResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (!isTouchDevice && typeof ResizeObserver !== "undefined") {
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

    // Pointer move listener for desktop mouse interaction only
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // Never track touch on wave canvas
      mousePos.current = { x: e.clientX, y: e.clientY };
      markActive();
      if (animationFrameId.current === undefined) {
        animationFrameId.current = requestAnimationFrame(loop);
      }
    };

    if (interactive && !isTouchDevice) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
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
      if (interactive && !isTouchDevice) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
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
      className={cn("fixed pointer-events-none z-0", className)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "var(--actual-viewport-height, 100lvh)",
        transform: "translate3d(0, 0, 0)",
        WebkitTransform: "translate3d(0, 0, 0)",
        willChange: "transform",
      }}
    />
  );
};

export const WavePatternMemoized = memo(WavePattern);
export { WavePatternMemoized as WavePattern };
