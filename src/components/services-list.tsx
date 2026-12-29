"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { services, type ServiceItem } from "@/data/site-content";
import { Eyebrow } from "@/components/ui/eyebrow";
import { OptikButton } from "@/components/ui/optik-button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { IconArrowUpRight, IconCheck, IconClose } from "@/components/icons";

function MobileStackingCard({
  service,
  index,
  total,
  progress,
  onSelect,
}: {
  service: ServiceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelect: (service: ServiceItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isLast = index === total - 1;

  // Target scale decreases slightly for earlier cards so the stack fans cleanly
  const targetScale = isLast ? 1 : 0.91 + index * 0.015;
  const start = index / total;
  const end = 1;

  const scale = useTransform(progress, [start, end], [1, targetScale]);
  const dimOpacity = useTransform(
    progress,
    [start, Math.min(1, start + 0.25)],
    [0, isLast ? 0 : 0.14],
  );

  return (
    <div
      className="sticky pb-6"
      style={{
        top: `${82 + index * 14}px`,
        zIndex: index + 1,
      }}
    >
      <motion.button
        type="button"
        aria-haspopup="dialog"
        onClick={() => onSelect(service)}
        style={
          prefersReducedMotion
            ? undefined
            : { scale, transformOrigin: "top center" }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        className="group relative flex w-full flex-col overflow-hidden rounded-[16px] border border-line bg-surface text-left shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
      >
        {/* Subtle progressive dim overlay as subsequent cards stack on top */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-ink"
          />
        )}

        {/* Service photo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 767px) 92vw, 400px"
            className="object-cover"
          />
        </div>

        {/* Card copy */}
        <div className="flex flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[22px] font-bold uppercase leading-tight text-ink">
              {service.title}
            </h3>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink">
              <IconArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 font-body text-[15px] leading-relaxed text-ink-body">
            {service.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-line px-3 py-1 font-display text-[11px] font-medium uppercase tracking-[0.04em] text-ink-heading"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.button>
    </div>
  );
}

export function ServicesList({ showHeader = true }: { showHeader?: boolean }) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null,
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mobileStackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: stackProgress } = useScroll({
    target: mobileStackRef,
    offset: ["start 85%", "end end"],
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedService && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!selectedService && dialog.open) {
      dialog.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  const closeAndContact = () => {
    dialogRef.current?.close();
    setSelectedService(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-20 bg-canvas py-20 md:py-28"
    >
      <div className="optik-container">
        {showHeader && (
          <ScrollReveal className="mb-12 flex flex-col items-start text-left md:mb-20">
            <Eyebrow>Services</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold uppercase leading-[1.05] text-ink">
              Service We Provide
            </h2>
          </ScrollReveal>
        )}

        {/* MOBILE VIEW (< md): Smoothly Stacking & Overlapping Sticky Cards */}
        <div
          ref={mobileStackRef}
          className="relative pb-6 md:hidden"
          aria-label="Services cards"
        >
          {services.map((service, index) => (
            <MobileStackingCard
              key={service.slug}
              service={service}
              index={index}
              total={services.length}
              progress={stackProgress}
              onSelect={setSelectedService}
            />
          ))}
        </div>

        {/* DESKTOP VIEW (>= md): Signature Optik interactive hairline rows */}
        <div
          className="hidden border-t border-line md:block"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {services.map((service, index) => {
            const isHovered = hoveredSlug === service.slug;

            return (
              <ScrollReveal
                key={service.slug}
                delay={Math.min(index * 0.05, 0.25)}
              >
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelectedService(service)}
                  onMouseEnter={() => setHoveredSlug(service.slug)}
                  onFocus={() => setHoveredSlug(service.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className="group relative grid w-full grid-cols-12 items-center gap-5 border-b border-line py-10 text-left transition-colors duration-200 hover:bg-tint/40 lg:min-h-[166px]"
                >
                  {/* Giant outlined index number (01–06) */}
                  <div className="col-span-2 flex items-center">
                    <span className="outlined-index text-[clamp(3.25rem,5.5vw,5.75rem)]">
                      {service.number}
                    </span>
                  </div>

                  {/* Title + Description */}
                  <div className="col-span-5 lg:col-span-4">
                    <h3 className="flex items-center gap-2 font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold uppercase leading-tight text-ink">
                      <span>{service.title}</span>
                      <IconArrowUpRight className="h-5 w-5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </h3>
                    <p className="mt-2 max-w-[300px] font-body text-[15px] leading-relaxed text-ink-body">
                      {service.description}
                    </p>
                  </div>

                  {/* Center hover preview image */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative hidden lg:col-span-3 lg:flex lg:items-center lg:justify-center"
                  >
                    <div
                      className={`relative h-[160px] w-[220px] overflow-hidden rounded-[12px] border border-line-subtle bg-surface transition-all duration-300 ease-out ${
                        isHovered
                          ? "scale-100 opacity-100"
                          : "scale-95 opacity-0"
                      }`}
                    >
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="220px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Right-aligned uppercase category pills */}
                  <div className="col-span-5 flex flex-wrap items-center justify-end gap-2 lg:col-span-3">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-line px-4 py-1.5 font-display text-[12px] font-medium uppercase tracking-[0.04em] text-ink-heading transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Accessible single-page Service Scope Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="service-modal-title"
        onClose={() => setSelectedService(null)}
        onCancel={(e) => {
          e.preventDefault();
          e.currentTarget.close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[min(94vw,980px)] overflow-hidden rounded-[16px] border border-line bg-canvas p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-xs"
      >
        {selectedService && (
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left image */}
            <div className="relative aspect-[16/10] w-full bg-surface-alt md:col-span-5 md:aspect-auto md:min-h-[480px]">
              <Image
                src={selectedService.image}
                alt={selectedService.imageAlt}
                fill
                sizes="(max-width: 768px) 94vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Right details + full scope list */}
            <div className="relative max-h-[75vh] overflow-y-auto p-7 sm:p-9 md:col-span-7 md:max-h-[85vh]">
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => dialogRef.current?.close()}
                className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <IconClose className="h-4 w-4" />
              </button>

              <Eyebrow>Capability {selectedService.number}</Eyebrow>
              <h3
                id="service-modal-title"
                className="mt-3 pr-12 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold uppercase leading-[1.05] text-ink"
              >
                {selectedService.title}
              </h3>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-ink-body">
                {selectedService.longDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-[13px] font-semibold uppercase tracking-[0.05em] text-ink-muted">
                  Complete Scope of Service ({selectedService.items.length} Items)
                </h4>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {selectedService.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <span className="font-body text-[15px] text-ink-heading">
                        {item}
                      </span>
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tint text-ink">
                        <IconCheck className="h-3.5 w-3.5" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <OptikButton onClick={closeAndContact}>
                  Discuss This Service
                </OptikButton>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
