"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";

export function NameHighlight({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <mark className="relative isolate inline-block whitespace-nowrap bg-transparent px-1 text-inherit">
      <m.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[0.08em] top-[0.2em] -z-10 origin-left bg-[#d2cf9a]"
        initial={{ scaleX: reduceMotion ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      {children}
    </mark>
  );
}
