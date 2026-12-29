"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/data/site-content";

/* ─── layout constants ──────────────────────────────────────────────────── */
const CARD_W        = 300;   // px — collapsed card width
const CARD_H        = 400;   // px — card height
const PEEK_OFFSET   = 18;    // px — right-edge peek per card in stacked state
const EXPANDED_GAP  = 24;    // px — gap between cards when spread

/* Per-card depth step in stacked state */
const STACK_SCALE  = (i: number, total: number) => 1 - (total - 1 - i) * 0.028;
const STACK_Y      = (i: number, total: number) => (total - 1 - i) * 6;   // slight rise
const STACK_BRIGHT = (i: number, total: number) => 1 - (total - 1 - i) * 0.08;

/* Per-card x position when expanded — centred in viewport */
function expandedX(index: number, total: number, cardW: number, gap: number): number {
  const totalWidth = total * cardW + (total - 1) * gap;
  const startX     = -totalWidth / 2 + cardW / 2;
  return startX + index * (cardW + gap);
}

/* spring config matching the spec */
const SPRING = { type: "spring" as const, stiffness: 260, damping: 24 };

/* accent colours per service (matches existing site palette) */
const ACCENTS = [
  { bg: "#153c32", badge: "#d5f36b", text: "#fff" },
  { bg: "#2d4a3e", badge: "#d5f36b", text: "#fff" },
  { bg: "#1e3d2a", badge: "#d5f36b", text: "#fff" },
  { bg: "#1a3540", badge: "#d5f36b", text: "#fff" },
  { bg: "#2a3828", badge: "#d5f36b", text: "#fff" },
  { bg: "#322840", badge: "#d5f36b", text: "#fff" },
];

export function ServicesShowcase() {
  const [expanded,         setExpanded]         = useState(false);
  const [selectedService,  setSelectedService]  = useState<(typeof services)[number] | null>(null);
  const dialogRef  = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced    = useReducedMotion();

  const total = services.length;

  /* ── dialog open/close ─────────────────────────────────────────────── */
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (selectedService && !d.open) d.showModal();
    else if (!selectedService && d.open) d.close();
  }, [selectedService]);

  /* ── close dialog on backdrop click ───────────────────────────────── */
  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) e.currentTarget.close();
  }

  /* ── keyboard: Escape closes dialog ───────────────────────────────── */
  function handleDialogKey(e: React.KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "Escape") { e.preventDefault(); e.currentTarget.close(); }
  }

  /* ── expanded x positions ──────────────────────────────────────────── */
  const getX = (i: number) =>
    expanded ? expandedX(i, total, CARD_W, EXPANDED_GAP) : PEEK_OFFSET * i;

  /* ── stacked state values ──────────────────────────────────────────── */
  const getScale  = (i: number) => (!expanded && !reduced) ? STACK_SCALE(i, total)  : 1;
  const getY      = (i: number) => (!expanded && !reduced) ? STACK_Y(i, total)      : 0;
  const getBright = (i: number) => (!expanded && !reduced) ? STACK_BRIGHT(i, total) : 1;

  /* collapsed deck total width = card + (n-1)*peek */
  const deckWidth = CARD_W + (total - 1) * PEEK_OFFSET;

  return (
    <section
      className="svc-section"
      id="services"
      ref={sectionRef}
      aria-label="Our Services"
    >
      {/* ── heading ────────────────────────────────────────────────────── */}
      <div className="wrap">
        <div className="svc-heading">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            What we do
          </div>
          <h2 className="svc-h2">Our <em>Services.</em></h2>
          <p className="svc-sub">
            Six capabilities, one contractor — from first spark to final sign-off.
          </p>
        </div>
      </div>

      {/* ── deck container ─────────────────────────────────────────────── */}
      {/*
        Height is fixed to CARD_H so the page never shifts.
        When expanded the cards overflow horizontally inside a scroll wrapper.
        We use overflow-x:auto on the outer container when expanded.
      */}
      <div
        className={`svc-deck-outer${expanded ? " is-expanded" : ""}`}
        aria-label={expanded ? "Expanded service cards" : "Service card deck"}
      >
        {/* scroll container — only scrollable when expanded */}
        <div
          className="svc-deck-scroll"
          style={{
            /* give the scroll container a minimum width when expanded */
            minWidth: expanded
              ? total * CARD_W + (total - 1) * EXPANDED_GAP
              : deckWidth,
          }}
        >
          {/* interaction trigger — covers the whole deck */}
          <button
            className="svc-deck-trigger"
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse service cards" : "Expand service cards"}
            onClick={() => setExpanded((p) => !p)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setExpanded((p) => !p); }}
            tabIndex={0}
          />

          {/* cards */}
          {services.map((service, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <motion.article
                key={service.number}
                className="svc-card"
                style={{
                  width:  CARD_W,
                  height: CARD_H,
                  zIndex: expanded ? i + 1 : total - i,
                  /* position within the deck */
                  position: "absolute",
                  top: 0,
                  left: 0,
                  originX: 0.5,
                  originY: 1,
                }}
                animate={{
                  x:          getX(i),
                  scale:      getScale(i),
                  y:          getY(i),
                  filter:     `brightness(${getBright(i)})`,
                }}
                transition={reduced ? { duration: 0 } : SPRING}
                tabIndex={expanded ? 0 : i === 0 ? 0 : -1}
                aria-label={`${service.number} — ${service.title}`}
                onKeyDown={(e) => {
                  if (!expanded) return;
                  if (e.key === "Enter" || e.key === " ") setSelectedService(service);
                }}
                onClick={(e) => {
                  /* If not expanded, the outer button handles expand */
                  if (!expanded) return;
                  e.stopPropagation();
                  setSelectedService(service);
                }}
                whileHover={expanded ? { y: -6, transition: { duration: 0.2 } } : {}}
              >
                {/* photo */}
                <div className="svc-card-photo">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes={`${CARD_W}px`}
                    style={{ objectFit: "cover" }}
                    priority={i === 0}
                  />
                  <div className="svc-card-shade" />
                </div>

                {/* content */}
                <div className="svc-card-content" style={{ background: accent.bg }}>
                  <span
                    className="svc-card-badge"
                    style={{ background: accent.badge, color: "#17231f" }}
                  >
                    {service.number}
                  </span>
                  <h3 className="svc-card-title" style={{ color: accent.text }}>
                    {service.title}
                  </h3>
                  <p className="svc-card-desc" style={{ color: `${accent.text}99` }}>
                    {service.description}
                  </p>

                  {/* view button — only visible when expanded */}
                  <motion.button
                    className="svc-card-view"
                    onClick={(e) => { e.stopPropagation(); setSelectedService(service); }}
                    animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 8 }}
                    transition={{ duration: 0.18, delay: expanded ? 0.12 + i * 0.04 : 0 }}
                    tabIndex={expanded ? 0 : -1}
                    aria-label={`View details for ${service.title}`}
                  >
                    View details ↗
                  </motion.button>
                </div>

                {/* peek label — only visible in stacked state */}
                {!expanded && i > 0 && (
                  <div
                    className="svc-card-peek-label"
                    aria-hidden="true"
                    style={{ color: accent.badge }}
                  >
                    {service.number}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* ── expand / collapse hint ─────────────────────────────────────── */}
      <div className="wrap">
        <button
          className="svc-toggle-hint"
          onClick={() => setExpanded((p) => !p)}
          aria-label={expanded ? "Collapse service cards" : "Expand to see all services"}
        >
          <span className="svc-toggle-icon" aria-hidden="true">
            {expanded ? "✕" : "⊞"}
          </span>
          {expanded ? "Collapse" : "Explore all services"}
        </button>
      </div>

      {/* ── detail dialog ──────────────────────────────────────────────── */}
      <dialog
        className="service-dialog"
        ref={dialogRef}
        aria-labelledby="svc-dialog-title"
        onClose={() => setSelectedService(null)}
        onCancel={(e) => { e.preventDefault(); e.currentTarget.close(); }}
        onKeyDown={handleDialogKey}
        onClick={handleDialogClick}
      >
        {selectedService && (
          <div className="service-dialog-layout">
            <div className="service-dialog-image">
              <Image
                src={selectedService.image}
                alt={selectedService.imageAlt}
                fill
                sizes="(max-width: 760px) 100vw, 38vw"
                style={{ objectFit: "cover" }}
              />
              <span>{selectedService.number} / 06 · SUNRISE ENGINEERS</span>
            </div>
            <div className="service-dialog-copy">
              <button
                className="service-dialog-close"
                type="button"
                aria-label="Close service details"
                onClick={() => dialogRef.current?.close()}
              >
                <span aria-hidden="true">×</span>
              </button>
              <div className="eyebrow">
                <span className="eyebrow-line" /> CAPABILITY {selectedService.number}
              </div>
              <h3 id="svc-dialog-title">{selectedService.title}</h3>
              <p>{selectedService.description}</p>
              <div className="service-dialog-scope">
                <span>Scope of service</span>
                <ul>
                  {selectedService.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <a
                className="button button-lime"
                href="#contact"
                onClick={() => dialogRef.current?.close()}
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
