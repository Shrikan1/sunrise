import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PartnerMarquee } from "@/components/partner-marquee";
import { ValuesSection } from "@/components/values-section";
import { ServicesList } from "@/components/services-list";
import { CredentialsSection } from "@/components/credentials-section";
import { BigTextMarquee } from "@/components/big-text-marquee";
import { TechnicalHighlights } from "@/components/technical-highlights";
import { ContactSection } from "@/components/contact-section";
import { BackToTop } from "@/components/back-to-top";
import {
  ParallaxMedia,
  StickyHeroWrapper,
} from "@/components/sticky-section-transition";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/scroll-reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { OptikButton, OptikTextLink } from "@/components/ui/optik-button";
import { BrandRingWatermark, IconPhone } from "@/components/icons";
import { contact, stats } from "@/data/site-content";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main id="main-content">
        {/* Non-sticky anchor sentinel at very top so #home URL & scroll-to-top always hit y=0 */}
        <div id="home" aria-hidden="true" className="h-0 w-0" />

        {/* 1. HOME / HERO — Full-bleed bg on mobile, classic Optik split on desktop */}
        <StickyHeroWrapper>
          <section
            aria-label="Sunrise Engineers hero"
            className="relative overflow-hidden bg-dark-solid lg:bg-canvas lg:pt-10 lg:pb-24"
          >
            {/* MOBILE / TABLET (< lg): Full-bleed edge-to-edge hero behind transparent navbar */}
            <div className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden px-5 pb-10 pt-24 text-white sm:px-8 sm:pb-12 lg:hidden">
              {/* Full-bleed sunrise power-tower background photo */}
              <Image
                src="/images/optimized/hero-main.webp"
                alt="High-voltage power transmission towers silhouetted at golden sunrise"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 0px"
                className="object-cover object-[38%_46%]"
              />
              {/* High-contrast editorial scrim (WCAG >= 9:1) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,14,22,0.28) 0%, rgba(8,14,22,0.06) 34%, rgba(8,14,22,0.52) 64%, rgba(8,12,18,0.95) 100%)",
                }}
              />

              {/* Lower brand + value prop + thumb-friendly CTAs + trust bar */}
              <div className="relative z-10 w-full">
                <h1 className="font-display text-[clamp(4rem,18vw,6.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.02em] text-white">
                  SUNRISE
                  <span className="ml-[0.02em] text-amber-400">.</span>
                </h1>

                {/* Subtle brand hairline echoing the SE logo's amber & sky blue */}
                <div
                  aria-hidden="true"
                  className="mt-3 h-[2px] w-20 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #fbbf24 0%, #38bdf8 100%)",
                  }}
                />

                <p className="mt-3 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-white/95">
                  Electrical &amp; Energy Infrastructure
                </p>

                <p className="mt-3 max-w-[340px] font-body text-[15px] leading-[1.55] text-white/88">
                  Industrial electrical, transformer care, solar systems &amp;
                  MSEDCL approvals powering Maharashtra’s leading plants.
                </p>

                {/* Primary & secondary touch-friendly CTAs */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <OptikButton
                    href="#services"
                    variant="light"
                    className="w-full sm:w-auto"
                  >
                    Explore Our Work
                  </OptikButton>
                  <a
                    href={`tel:${contact.phonePrimary}`}
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-white/25 bg-white/10 px-5 font-display text-[13px] font-medium uppercase tracking-[0.04em] text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:w-auto"
                  >
                    <IconPhone className="h-4 w-4 text-amber-300" />
                    <span>Call {contact.phoneDisplay}</span>
                  </a>
                </div>

                {/* Compact real-metrics trust bar */}
                <div className="mt-6 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-4 text-center">
                  {stats.map((stat) => (
                    <div key={stat.label} className="px-2">
                      <div className="font-display text-[20px] font-bold leading-none text-white">
                        {stat.value}
                      </div>
                      <p className="mt-1 font-body text-[11px] leading-tight text-white/78">
                        {stat.label.replace(" of field ", " ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* DESKTOP (lg+): Classic Optik light asymmetric cutout hero */}
            <div className="optik-container relative hidden lg:block">
              <div className="relative min-h-[720px]">
                {/* Right cutout architectural substation seamlessly blended on #f7f7f7 */}
                <div className="absolute right-[-4%] top-0 aspect-[4/3] w-[74%] max-w-[980px]">
                  <Image
                    src="/images/generated/hero-substation-cutout.webp"
                    alt="Modern high-voltage industrial electrical substation pavilion"
                    fill
                    priority
                    sizes="72vw"
                    className="object-contain object-right-bottom"
                  />
                </div>

                {/* Left column intro + CTA */}
                <div className="relative z-10 max-w-[460px] pt-20 xl:pt-24">
                  <Eyebrow className="sm:text-[14px]">
                    Govt. Licensed Contractor · Pune
                  </Eyebrow>
                  <p className="mt-5 font-body text-[21px] leading-[1.55] text-ink-heading xl:text-[23px]">
                    Safe, reliable electrical infrastructure, transformer care,
                    solar power systems, and utility approvals powering
                    Maharashtra’s leading industries.
                  </p>
                  <div className="mt-9">
                    <OptikButton
                      href="#services"
                      className="h-[62px] pl-7 pr-4 text-[15px]"
                    >
                      Explore Our Work
                    </OptikButton>
                  </div>
                </div>

                {/* Giant full-width display H1 anchored along bottom overlapping cutout */}
                <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20">
                  <h1 className="hero-wordmark-blend font-display text-[clamp(3.6rem,13vw,11.2rem)] font-bold uppercase leading-[0.86] tracking-[-0.02em] select-none">
                    SUNRISE<span className="ml-[0.02em] text-ink">.</span>
                  </h1>
                  <p className="mt-2 font-display text-[clamp(1rem,1.8vw,1.4rem)] font-medium uppercase tracking-[0.14em] text-ink-heading">
                    Electrical &amp; Energy Infrastructure
                  </p>
                </div>
              </div>
            </div>
          </section>
        </StickyHeroWrapper>

        {/* Opaque overlapping surface that physically slides up over the sticky Hero (no white lip) */}
        <div className="relative z-10 rounded-t-[24px] bg-canvas shadow-[0_-20px_50px_rgba(0,0,0,0.22)] lg:rounded-t-none lg:shadow-none">
          {/* 2. ANGLED DARK PARTNER MARQUEE */}
          <PartnerMarquee />

          {/* 3. ABOUT — Intro, parallax staggered photos, stats */}
          <section id="about" className="scroll-mt-20 pt-24 pb-8 md:pt-32">
            <div className="optik-container">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
                {/* Left copy */}
                <ScrollReveal variant="fade-right" className="lg:col-span-4">
                  <Eyebrow>About Us</Eyebrow>
                  <h2 className="mt-4 font-display text-[clamp(2rem,3.3vw,2.9rem)] font-bold uppercase leading-[1.08] text-ink">
                    When Power Matters, Experience Matters.
                  </h2>
                  <p className="mt-5 max-w-[400px] font-body text-[16px] leading-[1.6] text-ink-body">
                    Sunrise Engineers is a government-licensed electrical
                    contractor with over a decade of field execution serving
                    Maharashtra’s industrial, manufacturing, and energy sectors.
                  </p>
                  <div className="mt-8">
                    <OptikTextLink href="#contact">
                      Talk to Our Team
                    </OptikTextLink>
                  </div>
                </ScrollReveal>

                {/* Center-right overlapping staggered photos with opposing parallax */}
                <div className="relative flex items-end justify-center gap-4 py-4 sm:gap-6 lg:col-span-6">
                  <BrandRingWatermark className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 text-tint select-none sm:h-[310px] sm:w-[310px]" />

                  <ScrollReveal
                    variant="clip-up"
                    className="relative z-10 mb-6 w-[36%] max-w-[200px] sm:mb-10"
                  >
                    <ParallaxMedia
                      offset={-22}
                      className="relative aspect-[182/223] overflow-hidden rounded-[12px] bg-surface-alt"
                    >
                      <Image
                        src="/images/optimized/about.webp"
                        alt="Sunrise Engineers technician working on electrical panel"
                        fill
                        sizes="(max-width: 1024px) 36vw, 18vw"
                        className="scale-110 object-cover"
                      />
                    </ParallaxMedia>
                  </ScrollReveal>
                  <ScrollReveal
                    variant="clip-up"
                    delay={0.14}
                    className="relative z-10 w-[58%] max-w-[340px]"
                  >
                    <ParallaxMedia
                      offset={24}
                      className="relative aspect-[332/480] overflow-hidden rounded-[12px] bg-surface-alt"
                    >
                      <Image
                        src="/images/optimized/audit.webp"
                        alt="Industrial electrical infrastructure assessment"
                        fill
                        sizes="(max-width: 1024px) 58vw, 28vw"
                        className="scale-110 object-cover"
                      />
                    </ParallaxMedia>
                  </ScrollReveal>
                </div>

                {/* Far right stacked metrics */}
                <StaggerGroup
                  staggerDelay={0.12}
                  className="flex flex-row flex-wrap justify-between gap-8 border-t border-line pt-8 lg:col-span-2 lg:flex-col lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
                >
                  {stats.map((stat) => (
                    <StaggerItem key={stat.label}>
                      <div className="font-display text-[clamp(2.25rem,3vw,2.75rem)] font-bold leading-none text-ink">
                        {stat.value}
                      </div>
                      <p className="mt-1.5 max-w-[130px] font-body text-[14px] leading-snug text-ink-body">
                        {stat.label}
                      </p>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>
          </section>

          {/* Scrollytelling Mission & Staggered 4-Card Core Values */}
          <ValuesSection />

          {/* 4. SERVICES — Mobile Stacking Cards / Desktop Interactive Hairline List */}
          <ServicesList />

          {/* 5. CREDENTIALS & COMPLIANCE */}
          <CredentialsSection />

          {/* 6. BIG-TEXT MARQUEE behind 2 tilted floating photos */}
          <BigTextMarquee />

          {/* 7. TECHNICAL HIGHLIGHTS — Scroll-driven tilted cards (R→L on mobile) */}
          <TechnicalHighlights />

          {/* 8. CONTACT — Info strip + full-bleed photo + underline form card */}
          <ContactSection />

          <Footer />
        </div>
      </main>

      <BackToTop />
    </div>
  );
}
