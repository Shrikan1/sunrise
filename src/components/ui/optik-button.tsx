"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { IconArrowRight, IconArrowUpRight } from "@/components/icons";

interface OptikButtonProps {
  href?: string;
  children: string;
  variant?: "dark" | "light";
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const MAGNETIC_SPRING = { stiffness: 320, damping: 24, mass: 0.4 };

export function OptikButton({
  href,
  children,
  variant = "dark",
  external = false,
  type = "button",
  disabled = false,
  onClick,
  className = "",
}: OptikButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || disabled) return;
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, dx)) * 6);
    rawY.set(Math.max(-1, Math.min(1, dy)) * 4);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const isLight = variant === "light";
  const baseClasses = `optik-btn group relative inline-flex h-[56px] min-h-[44px] items-center justify-between gap-4 overflow-hidden rounded-[10px] pl-6 pr-3.5 font-display text-[14px] font-medium uppercase tracking-[0.03em] transition-colors duration-200 ${
    isLight
      ? "bg-white text-ink hover:bg-surface-alt focus-visible:outline-white"
      : "bg-dark-surface text-white hover:bg-ink"
  } ${disabled ? "opacity-60 pointer-events-none" : ""} ${className}`;

  const innerContent = (
    <>
      {/* Subtle diagonal sheen sweep on hover (GPU-composited transform only) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] transition-transform duration-500 ease-out group-hover:translate-x-[130%] ${
          isLight
            ? "bg-gradient-to-r from-transparent via-ink/10 to-transparent"
            : "bg-gradient-to-r from-transparent via-white/15 to-transparent"
        }`}
      />
      <span className="btn-slide-inner relative z-10">
        <span className="btn-slide-track">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      </span>
      <span
        className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-rotate-12 ${
          isLight ? "bg-ink text-white" : "bg-white text-ink"
        }`}
      >
        <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  let control: React.ReactNode;
  if (href) {
    if (external) {
      control = (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          {innerContent}
        </a>
      );
    } else if (href.startsWith("#")) {
      control = (
        <a href={href} className={baseClasses}>
          {innerContent}
        </a>
      );
    } else {
      control = (
        <Link href={href} className={baseClasses}>
          {innerContent}
        </Link>
      );
    }
  } else {
    control = (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={baseClasses}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <motion.div
      ref={wrapperRef}
      style={prefersReducedMotion ? undefined : { x, y }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.965 }}
      transition={{ type: "spring", stiffness: 450, damping: 28 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex max-w-full"
    >
      {control}
    </motion.div>
  );
}

export function OptikTextLink({
  href,
  children,
  className = "",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const classes = `group inline-flex min-h-[36px] items-center gap-1.5 border-b border-ink/80 pb-1 font-display text-[13px] font-medium uppercase tracking-[0.04em] text-ink transition-colors duration-200 hover:border-ink/40 hover:text-ink-body ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <IconArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {inner}
    </Link>
  );
}
