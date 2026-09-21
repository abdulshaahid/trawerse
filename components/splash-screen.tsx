"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const progressRef = useRef(0);

  useEffect(() => {
    // Lock scrolling while splash screen is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let isPageLoaded =
      typeof document !== "undefined" &&
      (document.readyState === "complete" || document.readyState === "interactive");

    const handleLoad = () => {
      isPageLoaded = true;
    };

    if (typeof window !== "undefined") {
      window.addEventListener("load", handleLoad);
      window.addEventListener("DOMContentLoaded", handleLoad);
      document.addEventListener("readystatechange", handleLoad);
    }

    // Safety timeout: guaranteed to mark page as loaded within 1000ms
    const safetyTimer = setTimeout(() => {
      isPageLoaded = true;
    }, 1000);

    const startTime = Date.now();
    const minDuration = 800; // minimum display time for branded reveal

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;

      if (!isPageLoaded) {
        // Ramp up toward 85% while loading
        const target = Math.min(85, (elapsed / 800) * 85);
        progressRef.current += (target - progressRef.current) * 0.2 + 1;
      } else {
        // Once loaded, accelerate to 100%
        const target = 100;
        progressRef.current += (target - progressRef.current) * 0.25 + 1.5;
      }

      if (progressRef.current >= 100) {
        progressRef.current = 100;
      }

      const displayValue = Math.min(100, Math.round(progressRef.current));
      setProgress(displayValue);

      if (displayValue >= 100 && elapsed >= minDuration) {
        clearInterval(timer);
        setIsFading(true);
        setTimeout(() => {
          setIsDone(true);
          document.body.style.overflow = originalOverflow;
        }, 400);
      }
    }, 25);

    return () => {
      clearInterval(timer);
      clearTimeout(safetyTimer);
      if (typeof window !== "undefined") {
        window.removeEventListener("load", handleLoad);
        window.removeEventListener("DOMContentLoaded", handleLoad);
        document.removeEventListener("readystatechange", handleLoad);
      }
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      aria-hidden={isDone}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-500 ease-out select-none ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center justify-center px-4 max-w-sm w-full">
        {/* Trawerse Logo */}
        <div className="relative mb-8 transform transition-transform duration-500">
          <Image
            src="/trawerse.svg"
            alt="Trawerse"
            width={180}
            height={48}
            priority
            className="h-9 sm:h-11 w-auto"
          />
        </div>

        {/* Progress Bar Container */}
        <div className="w-48 sm:w-56 h-[3px] bg-white/[0.08] rounded-full overflow-hidden relative">
          <div
            className="h-full bg-accent rounded-full transition-all duration-75 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            {/* Subtle glow highlight at the leading edge */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-accent rounded-full opacity-60 pointer-events-none shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          </div>
        </div>

        {/* Numeric Progress percentage */}
        <div className="mt-3 flex items-center justify-between w-48 sm:w-56 text-[11px] font-mono text-white/40 tracking-wider">
          <span>INITIALIZING</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}
