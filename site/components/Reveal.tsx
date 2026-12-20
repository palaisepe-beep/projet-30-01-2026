"use client";
import { useReduce } from "./motion";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function Reveal({ children, delay = 0, y = 40, className = "", as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "span" }) {
  const reduce = useReduce();
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </M>
  );
}

/** Titre révélé ligne par ligne (masque). L'observation se fait sur le parent visible. */
export function LineReveal({ lines, className = "", delay = 0, lineClassName = "" }: { lines: ReactNode[]; className?: string; delay?: number; lineClassName?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReduce();
  return (
    <span ref={ref} className={`block ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="-mt-[0.14em] block overflow-hidden pt-[0.14em] pb-[0.04em]">
          <motion.span className={`block ${lineClassName}`} initial={{ y: "105%" }} animate={inView || reduce ? { y: "0%" } : { y: "105%" }}
            transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : delay + i * 0.09, ease: [0.16, 1, 0.3, 1] }}>
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Image qui se dévoile (rideau) avec léger zoom. */
export function ImageReveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReduce();
  const shown = inView || reduce;
  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full w-full" initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 }}
        animate={shown ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } : undefined}
        transition={{ duration: reduce ? 0 : 1.3, delay: reduce ? 0 : delay, ease: [0.76, 0, 0.24, 1] }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Parallaxe subtile. */
export function Parallax({ children, speed = 0.15, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}px`, `${speed * 100}px`]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}
