"use client";
import { useReduce } from "./motion";
import { motion } from "framer-motion";

/** Tracé GPS qui se dessine à l'apparition. */
export function GpsTrace({ d, className = "", stroke = "var(--color-lime)", width = 2.5, duration = 2.4, delay = 0, viewBox = "0 0 100 100", dot = true, once = true }: {
  d: string; className?: string; stroke?: string; width?: number; duration?: number; delay?: number; viewBox?: string; dot?: boolean; once?: boolean;
}) {
  const reduce = useReduce();
  const end = d.match(/(-?[\d.]+)[ ,](-?[\d.]+)\s*$/);
  const start = d.match(/^M\s*(-?[\d.]+)[ ,](-?[\d.]+)/);
  return (
    <svg viewBox={viewBox} className={className} fill="none" aria-hidden preserveAspectRatio="xMidYMid meet">
      <motion.path
        d={d}
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once, amount: 0.3 }}
        transition={{ duration, delay, ease: [0.65, 0, 0.35, 1] }}
      />
      {dot && start && <circle cx={start[1]} cy={start[2]} r={1.6} fill={stroke} vectorEffect="non-scaling-stroke" />}
      {dot && end && (
        <motion.circle cx={end[1]} cy={end[2]} r={2.4} fill="none" stroke={stroke} strokeWidth={1.5} vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once }}
          transition={{ delay: delay + duration, duration: 0.4 }} />
      )}
    </svg>
  );
}

