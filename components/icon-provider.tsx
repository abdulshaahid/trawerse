"use client";

import type { ReactNode } from "react";
import { IconContext } from "@phosphor-icons/react";

/** Site-wide icon defaults: Phosphor duotone at 24px (CSS size classes still override). */
export function IconProvider({ children }: { children: ReactNode }) {
  return <IconContext.Provider value={{ weight: "duotone", size: 24 }}>{children}</IconContext.Provider>;
}
