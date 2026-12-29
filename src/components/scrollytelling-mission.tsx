"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";

const MISSION_TEXT =
  "“To provide safe, reliable and innovative electrical solutions that power India’s industrial growth — with quality and safety at the heart of every project.”";

function RevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  );
}

/**
 * Scrollytelling Mission block: progressively illuminates each word as the
 * user scrolls through the section, paired with a live progress hairline.
 */
export function ScrollytellingMission() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const words = MISSION_TEXT.split(" ");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "end 52%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={sectionRef}
      className="relative mb-16 border-y border-line py-14 md:mb-24 md:py-20"
    >
      {/* Live scroll-driven accent hairline along top edge */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: lineScale, transformOrigin: "0% 50%" }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-accent"
        />
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-28 lg:col-span-3">
          <Eyebrow>Our Mission</Eyebrow>
          <p className="mt-3 max-w-[210px] font-body text-[14px] leading-relaxed text-ink-muted">
            Scroll to read the principle guiding every connection we make.
          </p>
        </div>

        <p className="font-display text-[clamp(1.5rem,2.7vw,2.45rem)] font-semibold uppercase leading-[1.2] text-ink lg:col-span-9">
          {prefersReducedMotion
            ? MISSION_TEXT
            : words.map((word, idx) => {
                const start = idx / words.length;
                const end = Math.min(1, start + 1.4 / words.length);
                return (
                  <RevealWord
                    key={`${word}-${idx}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
        </p>
      </div>
    </div>
  );
}
