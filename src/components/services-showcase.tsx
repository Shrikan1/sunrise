"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

/* ─── stacking constants ────────────────────────────────────────────────── */
const STACK_TOP_BASE  = 72;   // px: top of first card when sticky (≈ header height)
const STACK_TOP_STEP  = 14;   // px: each subsequent card sits 14 px lower
const STACK_SCALE_END = 0.94; // how much the outgoing card shrinks

export function ServicesShowcase() {
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);
  const dialogRef  = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  /* dialog open / close */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedService && !dialog.open) dialog.showModal();
    else if (!selectedService && dialog.open) dialog.close();
  }, [selectedService]);

  useLayoutEffect(() => {
    const section  = sectionRef.current;
    const viewport = viewportRef.current;
    const track    = trackRef.current;
    if (!section || !viewport || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const media   = gsap.matchMedia();

    /* ── DESKTOP: horizontal scroll with image reveals ──────────────── */
    media.add("(min-width: 761px)", () => {
      if (reduced) return;

      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (distance() <= 0) return;

      const hScroll = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: section,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* image clip-path + scale reveals */
      gsap.utils.toArray<HTMLElement>(".service-card-image", section).forEach((frame, idx) => {
        const isLate = idx >= 3;
        const cfg = {
          trigger: frame,
          ...(isLate ? { containerAnimation: hScroll } : {}),
          start: isLate ? "left right"  : "top 90%",
          end:   isLate ? "left 40%"    : "top 44%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        };

        gsap.fromTo(frame,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: cfg },
        );

        const img = frame.querySelector<HTMLElement>("img");
        if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: cfg });

        const copy = frame.parentElement?.querySelector<HTMLElement>(".service-card-copy");
        if (copy) {
          gsap.fromTo(copy,
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1, y: 0, ease: "none",
              scrollTrigger: {
                trigger: copy,
                containerAnimation: hScroll,
                start: "left right",
                end:   "left 55%",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    });

    /* ── MOBILE: stacking cards ─────────────────────────────────────── */
    media.add("(max-width: 760px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".service-card", section);

      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];

        /* Assign sticky top via inline style (matches CSS nth-child fallback) */
        card.style.top    = `${STACK_TOP_BASE + i * STACK_TOP_STEP}px`;
        card.style.zIndex = String(i + 1);

        if (!nextCard || reduced) return;

        /* Scale + dim the card as the NEXT card scrolls over it */
        const scaleEnd  = STACK_SCALE_END - i * 0.012; // subtle progression
        const alphaEnd  = 0.68;

        gsap.fromTo(card,
          { scale: 1, opacity: 1, transformOrigin: "top center" },
          {
            scale: scaleEnd,
            opacity: alphaEnd,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end:   `top ${STACK_TOP_BASE + i * STACK_TOP_STEP}px`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      /* clip-path reveal on mobile */
      if (!reduced) {
        cards.forEach((card) => {
          const frame = card.querySelector<HTMLElement>(".service-card-image");
          if (!frame) return;
          gsap.fromTo(frame,
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)", ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top 92%",
                end:   "top 55%",
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          );
          const img = frame.querySelector<HTMLElement>("img");
          if (img) {
            gsap.fromTo(img,
              { scale: 1.1 },
              {
                scale: 1, ease: "none",
                scrollTrigger: { trigger: frame, start: "top 92%", end: "top 55%", scrub: 0.7, invalidateOnRefresh: true },
              },
            );
          }
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    const raf = requestAnimationFrame(refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      media.revert();
    };
  }, []);

  return (
    <section className="services-showcase" id="services" ref={sectionRef}>
      <div className="wrap">
        <div className="services-gallery-heading">
          <h2>Our <em>Services.</em></h2>
        </div>

        <div className="service-scroll-viewport" ref={viewportRef}>
          <div className="service-grid" ref={trackRef}>
            {services.map((service, index) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-image">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1200px) 30vw, (min-width: 640px) 45vw, 100vw"
                    priority={index === 0}
                  />
                  <span className="service-image-shade" aria-hidden="true" />
                  <button
                    className="service-view"
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View ${service.title} details`}
                    onClick={() => setSelectedService(service)}
                  >
                    VIEW
                  </button>
                </div>
                <div className="service-card-copy">
                  <span>{service.number}</span>
                  <h3>{service.title}</h3>
                  <span className="service-card-arrow" aria-hidden="true">↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <dialog
        className="service-dialog"
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
        onClose={() => setSelectedService(null)}
        onCancel={(e) => { e.preventDefault(); e.currentTarget.close(); }}
        onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); e.currentTarget.close(); } }}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        {selectedService && (
          <div className="service-dialog-layout">
            <div className="service-dialog-image">
              <Image src={selectedService.image} alt={selectedService.imageAlt} fill sizes="(max-width: 760px) 100vw, 38vw" />
              <span>{selectedService.number} / 06 · SUNRISE ENGINEERS</span>
            </div>
            <div className="service-dialog-copy">
              <button className="service-dialog-close" type="button" aria-label="Close service details" onClick={() => dialogRef.current?.close()}>
                <span aria-hidden="true">×</span>
              </button>
              <div className="eyebrow"><span className="eyebrow-line" /> CAPABILITY {selectedService.number}</div>
              <h3 id="service-dialog-title">{selectedService.title}</h3>
              <p>{selectedService.description}</p>
              <div className="service-dialog-scope">
                <span>Scope of service</span>
                <ul>{selectedService.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <a className="button button-lime" href="#contact" onClick={() => dialogRef.current?.close()}>
                Discuss this service <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
