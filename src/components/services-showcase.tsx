"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/site-content";

gsap.registerPlugin(ScrollTrigger);

const serviceCategories = [
  "Industrial systems",
  "Power equipment",
  "Renewable energy",
  "Utility approvals",
  "Operations & maintenance",
  "Electrical planning",
];

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const featureRef = useRef<HTMLElement>(null);
  const service = services[active];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 761px)", () => {
      const progress = { value: 0 };
      const smoothProgress = gsap.quickTo(progress, "value", {
        duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1.15,
        ease: "power2.out",
        onUpdate: () => {
          const next = Math.min(services.length - 1, Math.floor(progress.value));
          setActive((current) => current === next ? current : next);
        },
      });
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: ({ progress: scrollProgress }) => smoothProgress(scrollProgress * services.length),
      });
      smoothProgress(trigger.progress * services.length);
      return () => {
        trigger.kill();
        gsap.killTweensOf(progress);
      };
    });
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const feature = featureRef.current;
    if (!feature) return;
    const image = feature.querySelector(".feature-image img");
    const text = feature.querySelectorAll(".feature-copy-top, h3, .feature-copy > p, .feature-services, .feature-copy > a");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (image) timeline.fromTo(image, { scale: 1.035, opacity: 0.75 }, { scale: 1, opacity: 1, duration: 0.9 }, 0);
    timeline.fromTo(text, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.045 }, 0.08);
    return () => { timeline.kill(); };
  }, [active]);

  return (
    <section className="services-showcase" id="services" ref={sectionRef} data-service={service.number}>
      <div className="wrap showcase-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> OUR CAPABILITIES · SCROLL TO EXPLORE</div><h2>Our<br /><em>Services.</em></h2></div></div>
      <div className="showcase-sticky" ref={stickyRef}>
        <div className="showcase-wrap">
          <div className="sequence-shell">
            {active > 0 && <div className="sequence-previous"><span>{services[active - 1].number}</span><strong>{services[active - 1].title}</strong><span>{serviceCategories[active - 1]}</span></div>}
            <div className="sequence-head"><span>{service.number}</span><strong>{service.title}</strong><span>{serviceCategories[active]}</span></div>
            <article className="service-feature" key={service.number} ref={featureRef} role="tabpanel">
              <div className="feature-image"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1664px) 31.25vw, 520px" priority={active === 0} /><span className="feature-count">SUNRISE ENGINEERS · {service.number} / 06</span></div>
              <div className="feature-copy"><div className="feature-copy-top"><span>Electrical solutions · Pune</span><span>Capability {service.number}</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="feature-services"><span>Scope of service</span><ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul></div><a className="text-link" href="#contact">Discuss this service <span className="arrow">→</span></a></div>
            </article>
            {active < services.length - 1 && <div className="sequence-next"><span>{services[active + 1].number}</span><strong>{services[active + 1].title}</strong><span>{serviceCategories[active + 1]}</span></div>}
          </div>
        </div>
      </div>
      <div className="service-mobile-list">
        {services.map((item) => (
          <article className="service-mobile-card" key={item.number} data-service={item.number}>
            <div className="service-mobile-image">
              <Image src={item.image} alt={item.imageAlt} fill sizes="100vw" />
              <span className="feature-count">SUNRISE ENGINEERS · {item.number} / 06</span>
            </div>
            <div className="service-mobile-copy">
              <div className="feature-copy-top"><span>Electrical solutions · Pune</span><span>Capability {item.number}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="feature-services">
                <span>Scope of service</span>
                <ul>{item.items.map((serviceItem) => <li key={serviceItem}>{serviceItem}</li>)}</ul>
              </div>
              <a className="text-link" href="#contact">Discuss this service <span className="arrow">→</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
