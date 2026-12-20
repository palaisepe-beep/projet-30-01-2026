"use client";
import { useReduce } from "../motion";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Settings } from "@/lib/types";
import { Button } from "../Button";
import { GpsTrace } from "../GpsTrace";
import { TRACES } from "@/lib/traces";

export function Hero({ settings, topo, nextEvent }: { settings: Settings; topo: string[]; nextEvent?: { label: string; href: string } }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduce();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const hasMedia = Boolean(settings.hero.video || settings.hero.image.src);
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-forest text-bone">
      <motion.div style={reduce ? undefined : { y: yBg }} className="absolute inset-0">
        {settings.hero.video ? (
          <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster={settings.hero.image.src || undefined} aria-hidden>
            <source src={settings.hero.video} />
          </video>
        ) : settings.hero.image.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={settings.hero.image.src} alt={settings.hero.image.alt} className="h-full w-full object-cover" fetchPriority="high" />
        ) : (
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full text-lime" aria-hidden>
            <g fill="none" stroke="currentColor">
              {topo.map((d, i) => (
                <motion.path key={i} d={d} strokeWidth={i % 5 === 4 ? 1.4 : 0.6} vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: i % 5 === 4 ? 0.28 : 0.14 }}
                  transition={{ duration: 2.2, delay: 0.4 + i * 0.05, ease: "easeOut" }} />
              ))}
            </g>
          </svg>
        )}
        {hasMedia && <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-forest/20" />}
      </motion.div>

      <GpsTrace d={TRACES.hero} viewBox="0 0 1440 900" className="pointer-events-none absolute inset-0 h-full w-full" width={3} duration={3.2} delay={0.9} />

      <motion.div style={reduce ? undefined : { y: yTitle, opacity: fade }} className="container-x relative z-10 flex flex-1 flex-col justify-end pt-32 pb-28 md:pb-32">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="eyebrow mb-6 flex items-center gap-3 text-lime">
          <span className="h-2 w-2 animate-pulse bg-lime" /> Running &amp; ramassage — {settings.city}
        </motion.p>
        <h1 className="display-xl">
          {["Courir pour", "plus que soi."].map((l, i) => (
            <span key={i} className="-mt-[0.14em] block overflow-hidden pt-[0.14em] pb-[0.03em]">
              <motion.span className={`block ${i === 1 ? "text-lime" : ""}`} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.2, delay: 0.5 + i * 0.12, ease }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }}
            className="max-w-md text-lg leading-snug text-bone/85 md:col-span-5 md:text-xl">
            « Chaque foulée est une occasion de rendre notre environnement plus propre. »
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.9, ease }}
            className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <Button href="/adhesion">Rejoindre le mouvement</Button>
            <Button href="/association" variant="ghost-light">Découvrir notre mission</Button>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-bone/15">
        <div className="container-x flex h-14 items-center justify-between gap-6 text-bone/70">
          <span className="eyebrow hidden sm:block">{settings.coordinates}</span>
          {nextEvent ? (
            <a href={nextEvent.href} className="eyebrow truncate text-lime link-u">Prochaine sortie — {nextEvent.label} →</a>
          ) : <span className="eyebrow">Saison en préparation</span>}
          <span className="eyebrow flex items-center gap-2"><span className="hidden md:inline">Défiler</span><span className="block h-6 w-px origin-top animate-pulse bg-lime" /></span>
        </div>
      </div>
    </section>
  );
}
