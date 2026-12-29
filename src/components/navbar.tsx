"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { contact, navLinks } from "@/data/site-content";
import {
  IconChevronRight,
  IconClose,
  IconMenu,
  IconPhone,
} from "@/components/icons";

const HEADER_OFFSET = 76;

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [pastHero, setPastHero] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  // Deterministic scroll-spy + transparent header state over the full-bleed hero
  const updateActiveFromScroll = useCallback(() => {
    const y = window.scrollY;
    setPastHero(y > Math.max(180, window.innerHeight - 120));

    if (
      window.innerHeight + y >=
      document.documentElement.scrollHeight - 40
    ) {
      setActiveSection("#contact");
      return;
    }

    const probeY = y + HEADER_OFFSET + 140;
    let current = "#home";
    for (const link of navLinks) {
      if (link.href === "#home") continue;
      const el = document.getElementById(link.href.slice(1));
      if (!el) continue;
      const top = el.getBoundingClientRect().top + y;
      if (top <= probeY) {
        current = link.href;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateActiveFromScroll();
          ticking = false;
        });
      }
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateActiveFromScroll]);

  // Smooth, exact anchor navigation + URL hash sync
  const navigateToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();
      setActiveSection(href);
      setMenuOpen(false);

      const behavior: ScrollBehavior = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
        ? "auto"
        : "smooth";

      if (href === "#home") {
        window.scrollTo({ top: 0, behavior });
        window.history.replaceState(null, "", "#home");
        return;
      }

      const target = document.getElementById(href.slice(1));
      if (target) {
        const top =
          target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top: Math.max(0, top), behavior });
        window.history.replaceState(null, "", href);
      }
    },
    [],
  );

  // Sync on direct hash loads (e.g. http://localhost:3000/#services)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || !navLinks.some((l) => l.href === hash)) return;
    if (hash === "#home") {
      setActiveSection("#home");
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (target) {
      const top =
        target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      setActiveSection(hash);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 w-full pt-4 pb-3 transition-colors duration-300 ${
          pastHero
            ? "border-b border-line bg-canvas/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <div className="optik-container flex h-12 items-center justify-between gap-6">
          {/* Left: Brand + Inline Section Links */}
          <div className="flex items-center gap-10 lg:gap-14">
            <a
              href="#home"
              onClick={(e) => navigateToSection(e, "#home")}
              className="inline-flex shrink-0 items-center gap-2.5"
              aria-label="Sunrise Engineers home"
            >
              <Image
                src="/images/optimized/sunrise-mark.webp"
                alt="Sunrise Engineers logo"
                width={36}
                height={36}
                priority
                unoptimized
                className="h-9 w-9 shrink-0 object-contain"
              />
              <span
                className={`font-display text-[22px] font-bold uppercase leading-none tracking-[-0.02em] transition-colors duration-300 ${
                  pastHero ? "text-ink-heading" : "text-white"
                }`}
              >
                SUNRISE
                <span
                  className={pastHero ? "text-accent" : "text-accent-bright"}
                >
                  .
                </span>
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex md:items-center md:gap-7"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => navigateToSection(e, link.href)}
                    className={`relative py-2 font-display text-[14px] font-medium uppercase tracking-[0.03em] transition-colors duration-200 ${
                      pastHero
                        ? isActive
                          ? "text-ink"
                          : "text-ink-body hover:text-ink"
                        : isActive
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${
                          pastHero ? "bg-accent" : "bg-accent-bright"
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right: Dual-circle tactile Phone Us CTA (adapts cleanly over dark hero vs light canvas) */}
          <motion.a
            href={`tel:${contact.phonePrimary}`}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="group hidden shrink-0 items-center gap-3 md:inline-flex"
            aria-label={`Call Sunrise Engineers at ${contact.phoneDisplay}`}
          >
            <span className="inline-flex items-center">
              <span
                className={`relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ease-out group-hover:-translate-x-0.5 ${
                  pastHero
                    ? "bg-tint text-ink group-hover:bg-dark-surface group-hover:text-white"
                    : "border border-white/25 bg-white/15 text-white backdrop-blur-md group-hover:bg-accent-bright group-hover:text-ink"
                }`}
              >
                <IconPhone className="h-[18px] w-[18px] transition-transform duration-200 group-hover:rotate-12" />
                <span
                  className="absolute right-1.5 top-1.5 flex h-2 w-2"
                  aria-hidden="true"
                >
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              </span>
              <span
                className={`-ml-3 inline-flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-200 ease-out group-hover:translate-x-1 ${
                  pastHero
                    ? "border-line-subtle bg-surface text-ink"
                    : "border-white/20 bg-black/30 text-white backdrop-blur-md"
                }`}
              >
                <IconChevronRight className="h-4 w-4" />
              </span>
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={`font-display text-[13px] font-semibold uppercase tracking-[0.02em] transition-colors ${
                  pastHero ? "text-ink" : "text-white"
                }`}
              >
                Phone Us
              </span>
              <span
                className={`font-body text-[14px] transition-colors ${
                  pastHero
                    ? "text-ink-body group-hover:text-ink"
                    : "text-white/80 group-hover:text-white"
                }`}
              >
                {contact.phoneDisplay}
              </span>
            </span>
          </motion.a>

          {/* Mobile menu button */}
          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-300 md:hidden ${
              pastHero
                ? "bg-ink text-white"
                : "border border-white/25 bg-black/25 text-white backdrop-blur-md"
            }`}
          >
            {menuOpen ? (
              <IconClose className="h-5 w-5" />
            ) : (
              <IconMenu className="h-5 w-5" />
            )}
          </motion.button>
        </div>

        {/* Scroll-linked Sunrise Amber progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent transition-opacity duration-300 ${
            pastHero ? "opacity-100" : "opacity-0"
          }`}
        />
      </header>

      {/* Mobile full-screen drawer rendered OUTSIDE <header> */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: "100%" }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col overflow-y-auto bg-canvas p-5 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <a
                href="#home"
                onClick={(e) => navigateToSection(e, "#home")}
                className="inline-flex items-center gap-2.5"
              >
                <Image
                  src="/images/optimized/sunrise-mark.webp"
                  alt="Sunrise Engineers logo"
                  width={34}
                  height={34}
                  unoptimized
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <span className="font-display text-[20px] font-bold uppercase tracking-[-0.02em] text-ink">
                  SUNRISE<span className="text-accent">.</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-ink text-white"
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="mt-6 flex flex-col divide-y divide-line"
            >
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={
                      prefersReducedMotion ? undefined : { opacity: 0, x: 18 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.04,
                      duration: 0.26,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={(e) => navigateToSection(e, link.href)}
                    className={`flex min-h-[60px] items-center justify-between py-4 font-display text-[28px] font-semibold uppercase ${
                      isActive ? "text-ink" : "text-ink-body"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      {isActive && (
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      )}
                      {link.label}
                    </span>
                    <IconChevronRight className="h-5 w-5" />
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 border-t border-line pt-6 pb-4">
              <p className="font-display text-[12px] uppercase tracking-[0.06em] text-ink-muted">
                24/7 Emergency Response
              </p>
              <a
                href={`tel:${contact.phonePrimary}`}
                className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-dark-surface px-5 font-display text-[15px] uppercase text-white"
              >
                <IconPhone className="h-4 w-4 text-accent-bright" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <p className="text-center font-body text-[14px] text-ink-body">
                {contact.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
