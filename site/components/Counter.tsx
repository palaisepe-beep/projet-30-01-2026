"use client";
import { useReduce } from "./motion";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReduce();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) { setN(value); return; }
    if (!inView) return;
    const c = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, duration, reduce]);
  const fmt = new Intl.NumberFormat("fr-FR");
  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden>{fmt.format(n)}</span>
      <span className="sr-only">{fmt.format(value)}</span>
    </span>
  );
}
