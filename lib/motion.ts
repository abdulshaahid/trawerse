/**
 * Shared Motion Tokens & Animation Utilities
 * Standardized GPU-composited animations for consistent reveal language across sections.
 */

export const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const // Premium fluid cubic-bezier curve
export const REVEAL_DURATION = 0.42 // 420ms snappy deceleration

export const VIEWPORT_CONFIG = {
  once: true,
  margin: "0px 0px -30px 0px",
  amount: 0.08,
} as const

// Hardware acceleration style snippet — translateZ(0) promotes to compositor layer
// without the VRAM overhead of will-change on every element
export const GPU_LAYER = {
  transform: "translate3d(0, 0, 0)",
  WebkitTransform: "translate3d(0, 0, 0)",
  backfaceVisibility: "hidden" as const,
  WebkitBackfaceVisibility: "hidden" as const,
}

// Standard Fade-Up Variant for text and container elements
export const fadeUpVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: REVEAL_DURATION,
      ease: SMOOTH_EASE,
      delay,
    },
  }),
}

// Subtle Scale + Fade Variant for media preview / cards / containers
export const fadeScaleVariant = {
  hidden: { opacity: 0, scale: 0.98, y: 10 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: REVEAL_DURATION,
      ease: SMOOTH_EASE,
      delay,
    },
  }),
}

// Fade-In Variant for subtle dividers and borders
export const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.38,
      ease: SMOOTH_EASE,
      delay,
    },
  }),
}
