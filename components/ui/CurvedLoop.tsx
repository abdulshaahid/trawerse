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
  speed = 2,
  className,
  curveAmount = 400,
  direction = 'left',
}) => {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const waveHeight = curveAmount;
  const pathD = `M-200,75 Q100,${75 - waveHeight} 400,75 T1000,75 T1600,75 T2200,75`;

  // Performance optimization: Cache the current offset value
  const cachedOffsetRef = useRef(0);

  const textLength = spacing;
  const repeatCount = textLength ? Math.ceil(2600 / textLength) + 1 : 2;
  const totalText = textLength
    ? Array(Math.max(2, repeatCount))
        .fill(text)
        .join('')
    : text;
  const ready = spacing > 0;

  // Intersection Observer to pause animations when off-screen
  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0].isIntersecting);
      },
      { rootMargin: '100px', threshold: 0.05 }
    );
    
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (measureRef.current) {
      setSpacing(measureRef.current.getComputedTextLength());
    }
  }, [text, className]);

  useEffect(() => {
    if (!spacing) return;
    if (textPathRef.current) {
      const initial = -spacing;
      textPathRef.current.setAttribute('startOffset', `${initial.toFixed(1)}px`);
      cachedOffsetRef.current = initial;
    }
  }, [spacing]);

  // High-performance time-based animation loop (rock-solid consistent speed regardless of scroll jank)
  useEffect(() => {
    if (!spacing || !ready || !isVisible) return;
    
    let frame = 0;
    let lastTime = performance.now();
    const pixelsPerSecond = (speed || 4) * 60;
    const isRight = direction === 'right';

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (textPathRef.current) {
        const move = (isRight ? pixelsPerSecond : -pixelsPerSecond) * dt;
        let newOffset = cachedOffsetRef.current + move;
        
        while (newOffset <= -spacing) newOffset += spacing;
        while (newOffset > 0) newOffset -= spacing;
        
        cachedOffsetRef.current = newOffset;
        textPathRef.current.setAttribute('startOffset', `${newOffset.toFixed(1)}px`);
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, ready, isVisible, direction]);

  return (
    <div
      ref={containerRef}
      className="curved-loop-jacket"
      style={{
        visibility: ready ? 'visible' : 'hidden',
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
          textRendering: 'optimizeSpeed',
          shapeRendering: 'auto',
          overflow: 'visible',
        }}
      >
        <text ref={measureRef} xmlSpace="preserve" style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}>
          {text}
        </text>
        <defs>
          <path ref={pathRef} id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready && (
          <text fontWeight="bold" xmlSpace="preserve" className={className}>
            <textPath ref={textPathRef} href={`#${pathId}`} startOffset={`${cachedOffsetRef.current.toFixed(1)}px`} xmlSpace="preserve">
              {totalText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};

export default CurvedLoop;
