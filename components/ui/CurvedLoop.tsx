"use client";

import { useRef, useEffect, useState, useMemo, useId, FC } from 'react';
import './CurvedLoop.css';

interface CurvedLoopProps {
  marqueeText?: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: 'left' | 'right';
}

const CurvedLoop: FC<CurvedLoopProps> = ({
  marqueeText = '',
  speed = 1,
  className,
  curveAmount = 400,
  direction = 'left',
}) => {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  const jacketRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const offsetRef = useRef<number>(0);
  const spacingRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  const [spacing, setSpacing] = useState(0);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const waveHeight = curveAmount;
  const pathD = `M-200,75 Q100,${75 - waveHeight} 400,75 T1000,75 T1600,75 T2200,75`;

  // Provide robust initial fallback so the loop is never blocked or invisible
  const activeSpacing = spacing > 0 ? spacing : Math.max(100, text.length * 28);
  const repeatCount = Math.max(5, Math.ceil(3200 / activeSpacing) + 3);
  const totalText = useMemo(() => text.repeat(repeatCount), [text, repeatCount]);

  // Robust multi-pass text measurement (handles web font loading, resize, orientation changes)
  useEffect(() => {
    const measure = () => {
      if (measureRef.current) {
        try {
          const len = measureRef.current.getComputedTextLength();
          if (len && len > 0) {
            spacingRef.current = len;
            setSpacing((prev) => (Math.abs(prev - len) > 1 ? len : prev));
          }
        } catch {
          // ignore measurement errors
        }
      }
    };

    measure();

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    window.addEventListener('resize', measure);
    const timeoutId = setTimeout(measure, 200);

    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(timeoutId);
    };
  }, [text, className]);

  // High-performance requestAnimationFrame loop with viewport-intersection pause:
  // Replaces SVG SMIL <animate> and pauses when out of view
  useEffect(() => {
    let isIntersecting = true;
    lastTimeRef.current = performance.now();

    const animate = (currentTime: number) => {
      if (!isIntersecting || (typeof document !== 'undefined' && document.hidden)) {
        rafIdRef.current = null;
        return;
      }

      const delta = (currentTime - (lastTimeRef.current || currentTime)) / 1000;
      lastTimeRef.current = currentTime;

      // In case spacing wasn't available on first tick, retry measuring
      if (spacingRef.current <= 0 && measureRef.current) {
        try {
          const len = measureRef.current.getComputedTextLength();
          if (len && len > 0) {
            spacingRef.current = len;
            setSpacing(len);
          }
        } catch {
          // ignore
        }
      }

      const currentSpacing = spacingRef.current > 0 ? spacingRef.current : Math.max(100, text.length * 28);
      const velocity = Math.max(10, speed * 60);

      if (direction === 'left') {
        offsetRef.current -= velocity * delta;
        if (offsetRef.current <= -currentSpacing) {
          offsetRef.current = offsetRef.current % currentSpacing;
        }
      } else {
        offsetRef.current += velocity * delta;
        if (offsetRef.current >= 0) {
          offsetRef.current = (offsetRef.current % currentSpacing) - currentSpacing;
        }
      }

      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', `${offsetRef.current}px`);
      }

      rafIdRef.current = requestAnimationFrame(animate);
    };

    rafIdRef.current = requestAnimationFrame(animate);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && jacketRef.current) {
      observer = new IntersectionObserver(([entry]) => {
        const wasIntersecting = isIntersecting;
        isIntersecting = entry.isIntersecting;
        if (isIntersecting && !wasIntersecting) {
          lastTimeRef.current = performance.now();
          if (rafIdRef.current === null) {
            rafIdRef.current = requestAnimationFrame(animate);
          }
        }
      }, { rootMargin: '120px 0px' });
      observer.observe(jacketRef.current);
    }

    // Prevent huge delta jumps when user switches tabs or unlocks screen
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastTimeRef.current = performance.now();
        if (isIntersecting && rafIdRef.current === null) {
          rafIdRef.current = requestAnimationFrame(animate);
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (observer) {
        observer.disconnect();
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [speed, direction, text]);

  return (
    <div
      ref={jacketRef}
      className="curved-loop-jacket"
      style={{
        willChange: 'transform',
        transform: 'translate3d(0, 0, 0)',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    >
      <svg
        className="curved-loop-svg"
        viewBox="-100 0 1840 150"
        preserveAspectRatio="xMidYMid slice"
        style={{
          shapeRendering: 'geometricPrecision',
          textRendering: 'geometricPrecision',
        }}
      >
        <defs>
          <path id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>

        {/* Hidden text matching font size and weight for accurate length measurement */}
        <text
          ref={measureRef}
          xmlSpace="preserve"
          className={className}
          fontWeight="bold"
          style={{
            position: 'absolute',
            opacity: 0,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {text}
        </text>

        {/* Visible animated marquee text driven by requestAnimationFrame */}
        <text fontWeight="bold" xmlSpace="preserve" className={className}>
          <textPath ref={textPathRef} href={`#${pathId}`} xmlSpace="preserve" startOffset="0px">
            {totalText}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default CurvedLoop;
