import { topoPaths } from "@/lib/geo";

/** Courbes de niveau décoratives, générées de façon déterministe. */
export function Topo({ seed = 7, className = "", stroke = "currentColor", opacity = 0.18, levels = 16, cx = 500, cy = 500 }: {
  seed?: number; className?: string; stroke?: string; opacity?: number; levels?: number; cx?: number; cy?: number;
}) {
  const paths = topoPaths({ seed, levels, cx, cy });
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none ${className}`} aria-hidden>
      <g fill="none" stroke={stroke} strokeWidth="1" opacity={opacity}>
        {paths.map((d, i) => (
          <path key={i} d={d} strokeWidth={i % 5 === 4 ? 1.8 : 0.9} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
