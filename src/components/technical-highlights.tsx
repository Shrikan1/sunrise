"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { technicalHighlights } from "@/data/site-content";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/scroll-reveal";
import { IconArrowUpRight } from "@/components/icons";

const CARD_TILTS = [-2, 1.8, -1.5];

export function TechnicalHighlights() {
  const prefersReducedMotion = useReducedMotion();
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mobileTrackRef,
    offset: ["start start", "end end"],
  });

  // Translate 3 cards (each ~78vw wide + gap) cleanly from right to left on vertical scroll
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-64%"]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <section className="relative z-10 bg-canvas py-20 md:py-24">
      <div className="optik-container">
        <ScrollReveal className="mb-10 flex flex-col items-start text-left md:mb-16">
          <Eyebrow>Highlights</Eyebrow>
          <h2 className="mt-4 max-w-[680px] font-display text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[1.08] text-ink">
            Technical Focus Areas
          </h2>
        </ScrollReveal>
      </div>

      {/* MOBILE (< md): Vertical scroll drives tilted cards gliding right → left */}
      <div
        ref={mobileTrackRef}
        className={`relative md:hidden ${prefersReducedMotion ? "" : "h-[190vh]"}`}
      >
        <div
          className={`${
            prefersReducedMotion
              ? "overflow-x-auto px-5 pb-4"
              : "sticky top-[96px] overflow-x-clip py-6"
          }`}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x }}
            className="flex w-max items-stretch gap-5 px-5"
          >
            {technicalHighlights.map((item, idx) => (
              <a
                key={item.title}
                href={item.href}
                style={{
                  transform: `rotate(${CARD_TILTS[idx % CARD_TILTS.length]}deg)`,
                }}
                className="group flex w-[76vw] max-w-[320px] shrink-0 flex-col rounded-[14px] border border-line bg-surface p-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-surface-alt">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="78vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <span className="font-body text-[13px] text-ink-body">
                    {item.label}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-line px-2.5 py-0.5 font-display text-[11px] font-medium uppercase tracking-[0.04em] text-ink-heading">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 flex items-start justify-between gap-2 font-display text-[19px] font-semibold uppercase leading-[1.2] text-ink">
                  <span>{item.title}</span>
                  <IconArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 opacity-70" />
                </h3>
              </a>
            ))}
          </motion.div>

          {/* Subtle scroll-progress bar underneath mobile tilted track */}
          {!prefersReducedMotion && (
            <div className="mx-auto mt-6 h-[2px] w-32 overflow-hidden rounded-full bg-line">
              <motion.div
                style={{ scaleX: progressScale, transformOrigin: "0% 50%" }}
                className="h-full w-full bg-ink"
              />
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP (>= md): 3-column grid with subtle editorial tilt that levels on hover */}
      <div className="optik-container hidden md:block">
        <StaggerGroup
          staggerDelay={0.1}
          className="grid grid-cols-3 gap-6 lg:gap-8"
        >
          {technicalHighlights.map((item, idx) => {
            const tiltClass =
              idx === 0
                ? "-rotate-[1.4deg]"
                : idx === 1
                  ? "rotate-[1.2deg] translate-y-2"
                  : "-rotate-[1.1deg]";

            return (
              <StaggerItem key={item.title}>
                <a
                  href={item.href}
                  className={`group block rounded-[14px] border border-line-subtle bg-surface p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:rotate-0 hover:translate-y-0 hover:shadow-[0_14px_34px_rgba(0,0,0,0.09)] ${tiltClass}`}
                >
                  <div className="relative aspect-[417/360] w-full overflow-hidden rounded-[10px] bg-surface-alt">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="32vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-body text-[14px] text-ink-body">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-line px-3 py-1 font-display text-[11px] font-medium uppercase tracking-[0.04em] text-ink-heading">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 flex items-start justify-between gap-3 font-display text-[clamp(1.15rem,1.5vw,1.4rem)] font-semibold uppercase leading-[1.2] text-ink transition-colors group-hover:text-ink-body">
                    <span>{item.title}</span>
                    <IconArrowUpRight className="mt-1 h-5 w-5 shrink-0 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </h3>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
