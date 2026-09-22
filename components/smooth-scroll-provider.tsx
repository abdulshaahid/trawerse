"use client";

import React, { useEffect, createContext, useContext, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Respect user's accessibility preferences
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenisInstance = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      // CRITICAL FOR LOW-END DEVICES:
      // syncTouch: false prevents JavaScript touch-hijacking and preserves 
      // the hardware-accelerated 60/120Hz native touch compositor momentum
      syncTouch: false,
      autoRaf: true,
      anchors: true,
    });

    window.__lenis = lenisInstance;
    setLenis(lenisInstance);

    return () => {
      lenisInstance.destroy();
      window.__lenis = undefined;
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  );
}
