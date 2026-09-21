"use client";

import React from "react";

interface MousePosition {
  x: number;
  y: number;
}

/**
 * Backward-compatibility shim for client chunks and cached browser sessions.
 * Completely no-op with zero listeners, zero state updates, and zero re-renders.
 */
export function MouseProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useMousePosition(_id?: string) {
  return {
    position: { x: 0, y: 0 } as MousePosition,
    isTouch: false,
  };
}
