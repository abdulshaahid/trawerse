'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

// React 19 emits a false-positive warning for next-themes' inline script tag during client rendering.
// Suppress this specific warning in development to prevent dev overlay/console noise.
if (process.env.NODE_ENV === 'development') {
  const originalError = console.error
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === 'string') {
      if (
        args[0].includes('Encountered a script tag while rendering React component') ||
        (args[0].includes('did not match') &&
          args.some((a) => typeof a === 'string' && (a.includes('data-new-gr') || a.includes('data-gr-ext')))) ||
        (args[0].includes("didn't match") &&
          args.some((a) => typeof a === 'string' && (a.includes('data-new-gr') || a.includes('data-gr-ext')))) ||
        args[0].includes("Can't perform a React state update on a component that hasn't mounted yet")
      ) {
        return
      }
    }
    originalError.apply(console, args)
  }
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
