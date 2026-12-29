"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── SVG icons ─────────────────────────────────────────────────────────── */
function IconBolt()   { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M11 2 4 11h7l-2 7 9-10h-7l2-6Z" fill="currentColor"/></svg>; }
function IconShield() { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2 3 5v5c0 4.1 3 7.9 7 9 4-1.1 7-4.9 7-9V5l-7-3Z" fill="currentColor"/></svg>; }
function IconStar()   { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m10 2 2.4 5H18l-4.5 3.3 1.7 5.4L10 13l-5.2 2.7 1.7-5.4L2 7h5.6L10 2Z" fill="currentColor"/></svg>; }
function IconDiamond(){ return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2 2 9l8 9 8-9-8-7Z" fill="currentColor"/></svg>; }
function IconTag()    { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 3h7l7 7-7 7-7-7V3Z" fill="currentColor"/><circle cx="7" cy="7" r="1.5" fill="#fff"/></svg>; }
function IconGrid()   { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2" y="2" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="11" y="2" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="2" y="11" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="11" y="11" width="7" height="7" rx="1.5" fill="currentColor"/></svg>; }

/* ── Data ──────────────────────────────────────────────────────────────── */
const CARDS = [
  { Icon: IconBolt,    title: "Quick, safe & sure service",    body: "24-hour emergency response handled by a qualified engineer, not a call centre." },
  { Icon: IconShield,  title: "Licensed & compliant",          body: "Government-licensed under Maharashtra regulations. Licence No. 212320000410102019." },
  { Icon: IconStar,    title: "Experienced professionals",     body: "Skilled technicians with hands-on experience across Maharashtra's largest facilities." },
  { Icon: IconDiamond, title: "Quality materials & equipment", body: "Grade A supply and current-specification equipment. No shortcuts, no substitutions." },
  { Icon: IconTag,     title: "Transparent pricing",           body: "Itemised quotes before a single bolt is tightened. Zero hidden charges, ever." },
  { Icon: IconGrid,    title: "Complete project management",   body: "End-to-end from design and planning through commissioning and ongoing maintenance." },
];

const STATS = [
  { value: "24 hr",  label: "Emergency response"       },
  { value: "10 yr+", label: "Field experience"         },
  { value: "500+",   label: "Projects delivered"       },
  { value: "100%",   label: "Govt. certified"          },
  { value: "#1",     label: "Licensed contractor, Pune"},
];

/* ── Component ─────────────────────────────────────────────────────────── */
export function WhySection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const cardsRef    = useRef<HTMLDivElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {

      /* ── header block: wipe up ── */
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1, y: 0,
            stagger: 0.12,
            ease: "power2.out",
            duration: 0.7,
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      /* ── cards: staggered reveal ── */
      if (cardsRef.current) {
        gsap.fromTo(
          gsap.utils.toArray<HTMLElement>(".whs-card", cardsRef.current),
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1, y: 0,
            stagger: 0.09,
            ease: "power2.out",
            duration: 0.6,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      /* ── stats: staggered reveal ── */
      if (statsRef.current) {
        gsap.fromTo(
          gsap.utils.toArray<HTMLElement>(".whs-stat", statsRef.current),
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1, y: 0,
            stagger: 0.07,
            ease: "power2.out",
            duration: 0.55,
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          },
        );
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="whs" id="why" ref={sectionRef}>
      <div className="wrap">

        {/* ── HEADER ───────────────────────────────────────────────────── */}
        <div className="whs-header" ref={headerRef}>
          <div className="whs-header-left">
            <p className="whs-eyebrow">The Sunrise Difference</p>
            <h2 className="whs-h2">
              Why choose<br /><em>Sunrise?</em>
            </h2>
          </div>
          <p className="whs-desc">
            Over a decade in, more than{" "}
            <span className="whs-hl">500 projects delivered</span> across
            Maharashtra — and you&rsquo;re still the only one who controls{" "}
            <span className="whs-hl">your infrastructure</span>.
          </p>
        </div>

        {/* ── CARDS ────────────────────────────────────────────────────── */}
        <div className="whs-cards" ref={cardsRef}>
          {CARDS.map((c, i) => (
            <div className="whs-card" key={i}>
              <span className="whs-icon-chip"><c.Icon /></span>
              <h3 className="whs-card-title">{c.title}</h3>
              <p  className="whs-card-body">{c.body}</p>
            </div>
          ))}
        </div>

        {/* ── STATS ────────────────────────────────────────────────────── */}
        <div className="whs-stats" ref={statsRef}>
          {STATS.map((s) => (
            <div className="whs-stat" key={s.label}>
              <span className="whs-stat-val">{s.value}</span>
              <span className="whs-stat-lbl">{s.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
