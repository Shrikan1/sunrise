"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * True Scroll-Driven Overlap Animation:
 * MUST be rendered directly as a sticky sibling of the next opaque z-10 panel
 * inside <main>, so the hero stays pinned edge-to-edge while the next section
 * physically glides up and overlaps directly over it with ZERO gap.
 */
export function StickyHeroWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Measure page scroll over the first viewport height
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 760], [0, -40]);
  const scale = useTransform(scrollY, [0, 760], [1, 1.05]);
  const veilOpacity = useTransform(scrollY, [0, 650], [0, 0.55]);

  return (
    <div
      ref={sentinelRef}
      className="sticky top-0 z-0 overflow-x-clip bg-dark-solid lg:top-[76px] lg:bg-canvas"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { scale, y, transformOrigin: "center center" }
        }
        className="relative"
      >
        {children}
      </motion.div>

      {/* Progressive darkening veil as the next section overlaps over the pinned hero */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: veilOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-black"
        />
      )}
    </div>
  );
}

/**
 * Scroll-linked vertical parallax container for staggered editorial photos.
 */
export function ParallaxMedia({
  children,
  offset = 32,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
