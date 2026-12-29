"use client";

import { motion, useReducedMotion } from "framer-motion";

type RevealVariant = "fade-up" | "fade-left" | "fade-right" | "clip-up";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 0.65,
  className = "",
}: {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialByVariant = {
    "fade-up": { opacity: 0, y: 28 },
    "fade-left": { opacity: 0, x: -28 },
    "fade-right": { opacity: 0, x: 28 },
    "clip-up": { opacity: 0, clipPath: "inset(14% 0% 0% 0% round 12px)" },
  }[variant];

  const animateByVariant = {
    "fade-up": { opacity: 1, y: 0 },
    "fade-left": { opacity: 1, x: 0 },
    "fade-right": { opacity: 1, x: 0 },
    "clip-up": { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 12px)" },
  }[variant];

  return (
    <motion.div
      initial={initialByVariant}
      whileInView={animateByVariant}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = "",
  staggerDelay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
