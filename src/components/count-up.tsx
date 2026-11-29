"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 1 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const digits = value.match(/^\d+/)?.[0] ?? "0";
  const target = Number(digits);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, target, {
      duration: 1.2,
      ease: "linear",
      onUpdate: (latest) => setCount(Math.floor(latest)),
      onComplete: () => setCount(target),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, target]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        <span className="tabular-nums">{reduceMotion ? target : count}</span>
        {value.slice(digits.length)}
      </span>
    </span>
  );
}
