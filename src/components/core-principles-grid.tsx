"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { coreValues } from "@/data/site-content";

type CoreValue = (typeof coreValues)[number];

function PrincipleCard({
  value,
  index,
  total,
  progress,
}: {
  value: CoreValue;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();

  // Staggered scroll window so cards cascade 01 -> 02 -> 03 -> 04
  const step = 0.55 / total;
  const start = index * step;
  const end = Math.min(1, start + 0.45);

  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const y = useTransform(progress, [start, end], [64, 0]);
  const scale = useTransform(progress, [start, end], [0.93, 1]);
  const rotate = useTransform(
    progress,
    [start, end],
    [index % 2 === 0 ? -2.2 : 2.2, 0],
  );
  const lineScale = useTransform(progress, [start, end], [0, 1]);
  const imgScale = useTransform(progress, [start, end], [1.18, 1]);

  return (
    <motion.article
      style={
        prefersReducedMotion
          ? undefined
          : { opacity, y, scale, rotate, transformOrigin: "center bottom" }
      }
      className={`group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[12px] p-7 transition-shadow duration-300 ease-out hover:shadow-[0_14px_34px_rgba(0,0,0,0.1)] ${
        value.isDark
          ? "bg-dark-solid text-white"
          : "border border-line bg-surface text-ink"
      }`}
    >
      {/* Sequential scroll-linked top progress hairline */}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{ scaleX: lineScale, transformOrigin: "0% 50%" }}
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] ${
            value.isDark ? "bg-accent-bright" : "bg-accent"
          }`}
        />
      )}

      {value.isDark && (
        <>
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scale: imgScale }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={value.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover opacity-35"
            />
          </motion.div>
          <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
        </>
      )}

      <span
        className={`relative z-10 font-display text-[44px] font-bold leading-none transition-colors duration-300 ${
          value.isDark
            ? "text-white/55 group-hover:text-white/85"
            : "text-ink/20 group-hover:text-ink/50"
        }`}
      >
        {value.number}
      </span>

      <div className="relative z-10 mt-12">
        <h3 className="font-display text-[22px] font-semibold uppercase leading-tight">
          {value.title}
        </h3>
        <p
          className={`mt-3 font-body text-[15px] leading-relaxed ${
            value.isDark ? "text-white/85" : "text-ink-body"
          }`}
        >
          {value.body}
        </p>
      </div>
    </motion.article>
  );
}

export function CorePrinciplesGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 92%", "center 55%"],
  });

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {coreValues.map((value, index) => (
        <PrincipleCard
          key={value.number}
          value={value}
          index={index}
          total={coreValues.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
