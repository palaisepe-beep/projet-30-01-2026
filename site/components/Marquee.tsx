import { Fragment } from "react";

export function Marquee({ items, className = "", duration = 40, reverse = false, separator = "✳" }: { items: string[]; className?: string; duration?: number; reverse?: boolean; separator?: string }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <Fragment key={i}>
          <span className="px-6">{t}</span>
          <span className="px-2 text-[0.5em] text-lime" aria-hidden>{separator}</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className={`flex overflow-hidden whitespace-nowrap select-none ${className}`} aria-label={items.join(" · ")}>
      <div className="flex animate-marquee" style={{ ["--marquee-duration" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }} aria-hidden>
        {row}
        {row}
      </div>
    </div>
  );
}
