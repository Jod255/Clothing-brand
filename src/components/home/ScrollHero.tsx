"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { SITE } from "@/lib/config";
import { formatDropDateTime } from "@/lib/format";
import type { Drop } from "@/lib/types";
import { useUI } from "@/lib/ui";
import { buttonClass } from "../ui/button";

// Under prefers-reduced-motion, these classes override motion's inline styles so everything renders static.
const STATIC_TRANSFORM = "motion-reduce:transform-none!";
const STATIC_OPACITY = "motion-reduce:opacity-100!";

const LINES = ["SEIRI &", "SEITON"];
const LINE_STARTS = [0, LINES[0].length];

// Fixed "unsorted" offsets for each letter (em and degrees). Scrolling sorts them back into line,
// a nod to the name: seiri = sort, seiton = set in order. Fixed values keep server and client HTML identical.
const SCATTER = [
  { y: -0.1, r: -4 },
  { y: 0.07, r: 3 },
  { y: -0.04, r: -2 },
  { y: 0.1, r: 3 },
  { y: -0.08, r: -3 },
  { y: 0, r: 0 },
  { y: 0.06, r: 4 },
  { y: 0.09, r: 2 },
  { y: -0.1, r: -3 },
  { y: 0.05, r: 2 },
  { y: -0.06, r: -4 },
  { y: 0.11, r: 3 },
  { y: -0.03, r: -2 },
];

// Scroll progress (0 to 1 through the section) at which each stage happens.
const SORTED_AT = 0.38;

function Letter({ char, index, progress }: { char: string; index: number; progress: MotionValue<number> }) {
  const scatter = SCATTER[index % SCATTER.length];
  const y = useTransform(progress, [0, SORTED_AT], [`${scatter.y}em`, "0em"]);
  const rotate = useTransform(progress, [0, SORTED_AT], [scatter.r, 0]);

  if (char === " ") return <span className="inline-block w-[0.28em]" />;
  return (
    <motion.span style={{ y, rotate }} className={`inline-block ${STATIC_TRANSFORM}`}>
      {char}
    </motion.span>
  );
}

/**
 * Home hero: the wordmark pinned to the viewport while the section scrolls past.
 * Stage 1: the scattered letters sort into line and a rule draws beneath them.
 * Stage 2: the wordmark settles smaller and higher while the tagline and calls to action come in.
 */
export function ScrollHero({ drop, saleText }: { drop: Drop | null; saleText: string | null }) {
  const ref = useRef<HTMLElement>(null);
  const setPrivateAccessOpen = useUI((s) => s.setPrivateAccessOpen);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const ruleScale = useTransform(scrollYProgress, [0.18, SORTED_AT], [0, 1]);
  const wordScale = useTransform(scrollYProgress, [SORTED_AT, 0.7], [1, 0.82]);
  const wordY = useTransform(scrollYProgress, [SORTED_AT, 0.7], ["0%", "-12%"]);
  const wordSpacing = useTransform(scrollYProgress, [SORTED_AT, 0.7], ["0em", "0.06em"]);

  const taglineOpacity = useTransform(scrollYProgress, [0.45, 0.62], [0, 1]);
  const taglineY = useTransform(scrollYProgress, [0.45, 0.62], [32, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.58, 0.75], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.58, 0.75], [32, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} aria-label="Introduction" className="relative h-[240svh] motion-reduce:h-auto">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] min-h-[520px] flex-col overflow-hidden">
        {saleText && (
          <Link
            href="/shop"
            className="relative z-10 block bg-moss px-4 py-3 text-center font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white sm:text-lg"
          >
            {saleText}
          </Link>
        )}
        {drop && (
          <p className="relative z-10 px-4 pt-5 text-right font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-stone sm:px-6 sm:text-[11px]">
            {drop.name}
            <br />
            <span className="font-normal normal-case tracking-normal">{formatDropDateTime(drop.startsAt)}</span>
          </p>
        )}

        <div className="flex flex-1 items-center justify-center px-4">
          <motion.div
            style={{ scale: wordScale, y: wordY }}
            className={`flex flex-col items-center ${STATIC_TRANSFORM}`}
          >
            <motion.h1
              aria-label={SITE.name}
              style={{ letterSpacing: wordSpacing }}
              className="select-none text-center font-display text-[clamp(3.75rem,14vw,11rem)] font-extrabold uppercase leading-[0.86] text-charcoal"
            >
              {LINES.map((line, lineIndex) => (
                <span key={line} aria-hidden className="block whitespace-nowrap">
                  {[...line].map((char, charIndex) => (
                    <Letter
                      key={charIndex}
                      char={char}
                      index={LINE_STARTS[lineIndex] + charIndex}
                      progress={scrollYProgress}
                    />
                  ))}
                </span>
              ))}
            </motion.h1>
            <motion.div
              aria-hidden
              style={{ scaleX: ruleScale }}
              className={`mt-6 h-px w-full origin-center bg-charcoal ${STATIC_TRANSFORM}`}
            />
          </motion.div>
        </div>

        <div className="relative z-10 grid gap-6 px-4 pb-8 sm:px-6 md:grid-cols-2 md:items-end">
          <motion.p
            style={{ opacity: taglineOpacity, y: taglineY }}
            className={`font-display font-extrabold ${STATIC_OPACITY} ${STATIC_TRANSFORM}`}
          >
            <span lang="ja" className="block text-4xl leading-none sm:text-6xl">
              整理 ・ 整頓
            </span>
            <span className="mt-3 block text-base uppercase tracking-[0.06em] text-stone sm:text-xl">
              To sort and set in order
            </span>
          </motion.p>
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY }}
            className={`flex flex-col gap-3 sm:flex-row md:justify-end ${STATIC_OPACITY} ${STATIC_TRANSFORM}`}
          >
            <Link href="/shop" className={buttonClass("solid")}>
              Explore collection
            </Link>
            <button type="button" onClick={() => setPrivateAccessOpen(true)} className={buttonClass("outline")}>
              Join S&amp;S Club
            </button>
          </motion.div>
        </div>

        <motion.p
          aria-hidden
          style={{ opacity: cueOpacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-stone motion-reduce:hidden"
        >
          Scroll
        </motion.p>
      </div>
      <p className="sr-only">{SITE.description}</p>
    </section>
  );
}
