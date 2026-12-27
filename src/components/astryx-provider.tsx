"use client";

import type { ReactNode } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";

type Mode = "light" | "dark";

export function AstryxProvider({
  children,
  mode = "light",
}: {
  children: ReactNode;
  mode?: Mode;
}) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      {children}
    </Theme>
  );
}
