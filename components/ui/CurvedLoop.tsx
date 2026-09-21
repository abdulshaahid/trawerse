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

  const measureRef = useRef<SVGTextElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const waveHeight = curveAmount;
  const pathD = `M-200,75 Q100,${75 - waveHeight} 400,75 T1000,75 T1600,75 T2200,75`;

  const textLength = spacing;
  const totalText = textLength
    ? Array(Math.ceil(1800 / textLength) + 2)
        .fill(text)
        .join('')
    : text;
  const ready = spacing > 0;

  useEffect(() => {
    if (measureRef.current) {
      setSpacing(measureRef.current.getComputedTextLength());
    }
  }, [text, className]);

  return (
    <div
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
          shapeRendering: 'geometricPrecision',
          textRendering: 'geometricPrecision',
        }}
      >
        <text ref={measureRef} xmlSpace="preserve" style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}>
          {text}
        </text>
        <defs>
          <path id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready && (
          <text fontWeight="bold" xmlSpace="preserve" className={className}>
            <textPath href={`#${pathId}`} xmlSpace="preserve">
              {totalText}
              <animate 
                attributeName="startOffset" 
                from={direction === 'left' ? "0" : `-${spacing}`} 
                to={direction === 'left' ? `-${spacing}` : "0"} 
                dur={`${Math.max(1, spacing / (speed * 60))}s`} 
                repeatCount="indefinite" 
              />
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};

export default CurvedLoop;
