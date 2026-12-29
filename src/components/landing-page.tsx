"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, services } from "@/data/site-content";
import { HeroSection } from "@/components/hero-section";
import { ServicesShowcase } from "@/components/services-showcase";
import { ClientsMarquee } from "@/components/clients-marquee";
import { IndustrialTransformerModel } from "@/components/industrial-transformer-model";

gsap.registerPlugin(ScrollTrigger);

const nav = [
  ["About", "#about"],
  ["Capabilities", "#services"],
  ["Clients", "#clients"],
  ["Contact", "#contact"],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerSolid, setHeaderSolid] = useState(false);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    function updateHeader() {
      const heroBottom = document.getElementById("home")?.getBoundingClientRect().bottom ?? 0;
      const coverTop = document.querySelector(".hero-cover-layer")?.getBoundingClientRect().top ?? Infinity;
      setHeaderSolid(heroBottom <= 90 || coverTop <= 110);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero-editorial");
    const coverLayer = document.querySelector<HTMLElement>(".hero-cover-layer");
    if (!hero || !coverLayer) return;

    const pinOptions = {
      trigger: hero,
      start: "top top",
      endTrigger: coverLayer,
      end: "top top",
      pin: true,
      pinSpacing: false,
      pinType: "fixed" as const,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    };
    const heroPhoto = hero.querySelector<HTMLElement>(".hero-photo");
    const timeline = heroPhoto && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? gsap.timeline({ scrollTrigger: { ...pinOptions, scrub: 0.8 } })
          .fromTo(heroPhoto, { scale: 1, yPercent: 0 }, { scale: 1.12, yPercent: 3, ease: "none" })
      : null;
    const pin = timeline ? null : ScrollTrigger.create(pinOptions);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      pin?.kill();
      ScrollTrigger.refresh();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const revealTargets = document.querySelectorAll(".intro-copy, .intro-visual, .why-model-panel, .why-card");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14 });

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = document.querySelector("main");
    if (!scope) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".intro-visual-frame", scope).forEach((frame) => {
        gsap.fromTo(frame,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 88%",
              end: "top 35%",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      const headings = gsap.utils.toArray<HTMLElement>(
        ".intro-copy h2, .services-gallery-heading h2, .contact-title h2",
        scope,
      );
      headings.forEach((heading) => {
        gsap.fromTo(heading,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              end: "top 58%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      const sectionContent = gsap.utils.toArray<HTMLElement>(
        ".trust-inner > *, .mission-inner > *, .why-copy > :not(.why-list), .client-banner-copy > *, .marquee-window, .contact-head > p, .contact-form, .contact-aside, .footer-main > *, .footer-bottom > *",
        scope,
      );
      sectionContent.forEach((element) => {
        gsap.fromTo(element,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 94%",
              end: "top 68%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, scope);

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, []);

  useEffect(() => {
    const visual = document.querySelector<HTMLElement>(".intro-visual");
    const image = visual?.querySelector<HTMLElement>(".intro-visual-frame img");
    if (!visual || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const bounds = visual.getBoundingClientRect();
      const range = window.innerHeight + bounds.height;
      const progress = (window.innerHeight - bounds.top) / range;
      image.style.setProperty("--intro-parallax-y", `${(progress - 0.5) * 24}px`);
    };
    const scheduleParallax = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };

    scheduleParallax();
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax);

    return () => {
      window.removeEventListener("scroll", scheduleParallax);
      window.removeEventListener("resize", scheduleParallax);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("Sending your enquiry…");
    const form = event.currentTarget;
    const data = new URLSearchParams(new FormData(form) as never);
    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbw5DCvKBfTu9E9SOaI7pEbwypbySXQJG1-Zyn2BHfDitTxpa2-UmuXZaozR6FX2etY3/exec", {
        method: "POST",
        body: data,
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("Thanks — your enquiry has been sent. Our team will be in touch.");
      form.reset();
    } catch {
      setStatus("We couldn’t submit the form right now. Please call +91 75070 05628 or email info@sunrise-engineers.co.in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <div className="topline"><div className="wrap topline-inner"><span>Government Licensed Electrical Contractor</span><span className="topline-right"><i /> 24/7 emergency response <span className="topline-divider">·</span> Pune, Maharashtra</span></div></div>
      <header className={headerSolid ? "header header-scrolled" : "header"}>
        <div className="wrap header-inner">
          <a className="brand" href="#home" aria-label="Sunrise Engineers home">
            <Image src="/images/extracted/01-logo.png" alt="Sunrise Engineers logo" width={68} height={54} priority />
            <span className="brand-copy"><strong>SUNRISE<span>.</span></strong><small>ENGINEERS</small></span>
          </a>
          <nav id="main-navigation" className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <a className="header-call" href={`tel:${contact.phonePrimary}`}><span className="call-icon" aria-hidden="true">☎</span><span><small>Talk to an engineer</small><strong>+91 75070 05628</strong></span></a>
          <button className={menuOpen ? "menu-toggle menu-open" : "menu-toggle"} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="main-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        </div>
      </header>

      <HeroSection />

      <div className="hero-cover-layer relative z-[2] isolate bg-[#f8f8f3]">
      <section className="trust-strip" id="trust-strip">
        <div className="wrap trust-inner"><p>Licensed for the work<br />that keeps you moving.</p><div><span>Electrical Contractor Licence</span><strong>212320000410102019</strong></div><div><span>GST Registration</span><strong>27ADXPW9890J1Z1</strong></div><div className="trust-badge"><span className="seal">✓</span><span><strong>Government licensed</strong><small>Certified & compliant</small></span></div></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="wrap intro-grid">
          <div className="intro-copy"><div className="eyebrow"><span className="eyebrow-line" /> Sunrise Engineers · Pune</div><h2>When power matters,<br /><em>experience matters.</em></h2><p className="intro-lead">Sunrise Engineers is a government-licensed electrical contractor with more than a decade of experience serving Maharashtra’s leading industries.</p><p>From industrial installations and transformer services to renewable energy systems, our team brings together practical expertise, responsible workmanship and a commitment to safety.</p><a className="text-link" href="#contact">Get to know our team <Arrow /></a></div>
          <div className="intro-visual"><div className="intro-visual-frame"><Image src="/images/about1.jpg" alt="Electrical installation work by Sunrise Engineers" width={780} height={600} /></div><div className="image-note"><span className="note-mark">S</span><span><strong>Powering progress</strong><small>With care at every connection</small></span></div></div>
        </div>
      </section>
      </div>

      <section className="mission-band"><div className="wrap mission-inner"><span className="mission-mark" aria-hidden="true">“</span><div className="max-[760px]:pr-10"><div className="eyebrow light"><span className="eyebrow-line" /> Our mission</div><p>To provide safe, reliable and innovative electrical solutions that power India’s industrial growth — with quality and safety at the heart of every project.</p></div><span className="absolute right-0 bottom-1 font-serif text-[76px] leading-none text-[#a8bb67] md:static md:justify-self-center md:text-[130px] md:leading-[.5]" aria-hidden="true">”</span></div></section>

      <ServicesShowcase />

      <section className="why section-pad">
        <div className="wrap why-grid">
          <div className="why-copy">
            <div className="eyebrow light"><span className="eyebrow-line" /> THE SUNRISE DIFFERENCE</div>
            <h2>Why choose<br /><em>Sunrise?</em></h2>
            <p className="why-intro">A dependable partner from the first conversation through commissioning and beyond.</p>
            <ul className="why-list">
              <li className="why-card"><span>01</span><div><h3>Quick, safe &amp; sure service</h3><p>24-hour emergency response for urgent electrical needs.</p></div></li>
              <li className="why-card"><span>02</span><div><h3>Licensed &amp; compliant</h3><p>Government-licensed work guided by regulations and safety standards.</p></div></li>
              <li className="why-card"><span>03</span><div><h3>Experienced professionals</h3><p>Skilled technicians with deep, hands-on industry experience.</p></div></li>
              <li className="why-card"><span>04</span><div><h3>Quality materials &amp; equipment</h3><p>Carefully selected materials and current equipment for every project.</p></div></li>
              <li className="why-card"><span>05</span><div><h3>Transparent pricing</h3><p>Competitive, straightforward pricing with no hidden surprises.</p></div></li>
              <li className="why-card"><span>06</span><div><h3>Complete project management</h3><p>End-to-end handling from planning and execution to maintenance.</p></div></li>
            </ul>
            <a className="button button-lime" href="#contact">Let’s talk about your project <Arrow diagonal /></a>
          </div>
          <aside className="why-model-panel" aria-label="Interactive industrial transformer model">
            <div className="why-model-topline">
              <span><i /> INDUSTRIAL POWER SYSTEMS</span>
              <span>ENGINEERING VIEW / 01</span>
            </div>
            <div className="why-model-stage">
              <span className="why-model-axis" aria-hidden="true">X <i /> Y <i /> Z</span>
              <IndustrialTransformerModel />
              <span className="why-model-index" aria-hidden="true">SE<br />01</span>
            </div>
            <div className="why-model-caption">
              <div><span>01</span><div><h3>Built for dependable power.</h3><p>Engineered details. Confident performance.</p></div></div>
              <span className="why-model-hint">DRAG TO ROTATE <i aria-hidden="true">↗</i></span>
            </div>
          </aside>
        </div>
      </section>

      <ClientsMarquee />

      <section className="contact section-pad" id="contact">
        <div className="wrap relative z-[1]">
          <div className="contact-head">
            <div className="contact-title">
              <svg className="contact-title-icon" viewBox="0 0 90 76" fill="none" aria-hidden="true">
                <path d="M8 8h49a6 6 0 0 1 6 6v27a6 6 0 0 1-6 6H29L10 59V47H8a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6Z" />
                <circle cx="18" cy="27" r="3.5" /><circle cx="32" cy="27" r="3.5" /><circle cx="46" cy="27" r="3.5" />
                <path d="M35 52h43a6 6 0 0 0 6-6V24a6 6 0 0 0-6-6h-8M48 62h12l16 10V62" />
                <path d="m49 39 22-22 8 8-22 22-11 3 3-11Z" /><path d="m66 22 8 8" />
              </svg>
              <div>
                <div className="eyebrow light"><span className="eyebrow-line" /> START A CONVERSATION</div>
                <h2>Talk to us today!</h2>
              </div>
            </div>
            <p>Tell us what you’re working on. Our team will help you find the right way forward.</p>
          </div>
          <div className="contact-grid">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-fields">
                <label className="contact-field"><span className="field-label">Full name <span className="field-required">*</span></span><input name="name" autoComplete="name" placeholder="Full name *" required /></label>
                <label className="contact-field"><span className="field-label">Email address <span className="field-required">*</span></span><input type="email" name="email" autoComplete="email" placeholder="Email address *" required /></label>
                <label className="contact-field"><span className="field-label">Phone number <span className="field-required">*</span></span><input type="tel" name="phone" autoComplete="tel" placeholder="Phone number *" required /></label>
                <label className="contact-field contact-service-field"><span className="field-label">Service required</span><select name="service" defaultValue=""><option value="" disabled>Select a capability</option>{services.map((service) => <option key={service.number}>{service.title}</option>)}</select></label>
                <label className="contact-field contact-message-field"><span className="field-label">Project details</span><textarea name="message" rows={3} placeholder="Project details *" /></label>
              </div>
              <button className="button button-lime submit-button" disabled={submitting}>{submitting ? "Sending…" : "Send enquiry"} <Arrow diagonal /></button>
              {status && <p className="form-status" role="status">{status}</p>}
            </form>
            <aside className="contact-aside">
              <div className="contact-detail"><span>Phone</span><a href={`tel:${contact.phonePrimary}`}>+91 75070 05628</a><small>+91 70668 87480 · +91 97663 60513</small></div>
              <div className="contact-detail"><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`mailto:${contact.salesEmail}`}>{contact.salesEmail}</a></div>
              <div className="contact-detail"><span>Office</span><p>{contact.address}</p><a className="map-link" href={contact.map} target="_blank" rel="noreferrer">Get directions <Arrow diagonal /></a></div>
              <div className="contact-hours"><span className="hours-icon">24</span><div><strong>Here when you need us.</strong><p>24/7 emergency service<br />Office: Mon–Sat, 9:00 AM–6:00 PM</p></div></div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#home"><Image src="/images/extracted/01-logo.png" alt="" width={58} height={46} /><span className="brand-copy"><strong>SUNRISE<span>.</span></strong><small>ENGINEERS</small></span></a><p>Save electricity for<br />your better tomorrow.</p><span className="footer-license">Government Licensed Electrical Contractor</span></div><div className="footer-links"><span>Explore</span><a href="#about">About Sunrise</a><a href="#services">Our capabilities</a><a href="#clients">Our clients</a><a href="#contact">Contact</a></div><div className="footer-links"><span>Capabilities</span>{services.map((service) => <a key={service.number} href="#services">{service.title}</a>)}</div><div className="footer-contact"><span>Get in touch</span><a href={`tel:${contact.phonePrimary}`}>+91 75070 05628</a><a href={`mailto:${contact.email}`}>{contact.email}</a><p>{contact.address}</p></div></div><div className="footer-bottom"><span>© 2025 Sunrise Engineers. All rights reserved.</span><span>Licence No. 212320000410102019 <i /> GST 27ADXPW9890J1Z1</span><a href="#home">Back to top ↑</a></div></div></footer>
      <a className="mobile-call" href={`tel:${contact.phonePrimary}`}>Call Sunrise Engineers <Arrow /></a>
    </main>
  );
}
