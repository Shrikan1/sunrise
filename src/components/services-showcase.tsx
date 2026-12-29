"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

export function ServicesShowcase() {
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedService && !dialog.open) dialog.showModal();
    else if (!selectedService && dialog.open) dialog.close();
  }, [selectedService]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 901px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (distance() <= 0) return;

      const horizontalStory = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: section,
          pinSpacing: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const imageFrames = gsap.utils.toArray<HTMLElement>(".service-card-image", section);
      imageFrames.forEach((frame, index) => {
        const revealScroll = {
          trigger: frame,
          ...(index >= 3 ? { containerAnimation: horizontalStory } : {}),
          start: index >= 3 ? "left right" : "top 88%",
          end: index >= 3 ? "left 38%" : "top 42%",
          scrub: 0.7,
          invalidateOnRefresh: true,
        };

        gsap.fromTo(frame,
          { clipPath: "inset(0 0 100% 0 round 0px)" },
          {
            clipPath: "inset(0 0 0% 0 round 0px)",
            ease: "none",
            scrollTrigger: { ...revealScroll },
          },
        );

        const image = frame.querySelector<HTMLElement>("img");
        if (image) {
          gsap.fromTo(image,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { ...revealScroll },
            },
          );
        }

        const copy = frame.parentElement?.querySelector<HTMLElement>(".service-card-copy");
        if (copy) {
          gsap.fromTo(copy,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: copy,
                containerAnimation: horizontalStory,
                start: "left right",
                end: "left 58%",
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    });

    media.add("(max-width: 900px)", () => {
      gsap.utils.toArray<HTMLElement>(".service-card-image", section).forEach((frame) => {
        gsap.fromTo(frame,
          { clipPath: "inset(0 0 100% 0 round 0px)" },
          {
            clipPath: "inset(0 0 0% 0 round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 88%",
              end: "top 42%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".service-card-copy", section).forEach((copy) => {
        gsap.fromTo(copy,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: copy,
              start: "top 92%",
              end: "top 65%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    media.add("(max-width: 760px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".service-card", section);
      cards.forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        gsap.fromTo(card,
          { scale: 1 },
          {
            scale: 0.96,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 78%",
              end: `top ${getComputedStyle(nextCard).top}`,
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    const refreshFrame = requestAnimationFrame(refresh);
    return () => {
      cancelAnimationFrame(refreshFrame);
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
        onCancel={(event) => {
          event.preventDefault();
          event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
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
                <ul>
                  {selectedService.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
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
