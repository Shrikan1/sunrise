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

        {/* 1. HOME / HERO — Unified full-bleed golden-hour dark hero across mobile & desktop */}
        <StickyHeroWrapper>
          <section
            aria-label="Sunrise Engineers hero"
            className="relative overflow-hidden bg-dark-solid"
          >
            <div className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-28 pb-10 text-white lg:pb-14">
              {/* Full-bleed sunrise power-tower background photo */}
              <Image
                src="/images/optimized/hero-main.webp"
                alt="High-voltage power transmission towers silhouetted at golden sunrise"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[38%_46%] lg:object-[50%_58%]"
              />
              {/* Editorial scrim keeping sky & sunrise radiant while guaranteeing >= 9:1 text contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,14,22,0.48) 0%, rgba(8,14,22,0.08) 34%, rgba(8,14,22,0.44) 64%, rgba(8,12,18,0.92) 100%)",
                }}
              />

              {/* Single semantic responsive hero layout */}
              <div className="optik-container relative z-10 w-full">
                <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left / Primary: Giant SUNRISE. wordmark + amber hairline */}
                  <div className="lg:col-span-7">
                    <Eyebrow light className="mb-4 hidden lg:inline-flex">
                      Govt. Licensed Electrical Contractor · Pune
                    </Eyebrow>
                    <h1 className="font-display text-[clamp(4rem,13.5vw,9.8rem)] font-bold uppercase leading-[0.84] tracking-[-0.025em] text-white">
                      SUNRISE
                      <span className="ml-[0.02em] text-accent-bright">.</span>
                    </h1>

                    {/* Signature brand hairline echoing the SE logo's amber & sky blue */}
                    <div
                      aria-hidden="true"
                      className="mt-4 h-[3px] w-24 rounded-full lg:w-32"
                      style={{
                        background:
                          "linear-gradient(90deg, #fbbf24 0%, #38bdf8 100%)",
                      }}
                    />

                    <p className="mt-3.5 font-display text-[13px] font-medium uppercase tracking-[0.16em] text-white/95 sm:text-[15px]">
                      Electrical &amp; Energy Infrastructure
                    </p>
                  </div>

                  {/* Right / Action column: Value prop + Magnetic CTAs */}
                  <div className="lg:col-span-5 lg:pb-1">
                    <p className="max-w-[440px] font-body text-[15px] leading-[1.6] text-white/88 sm:text-[18px]">
                      Industrial electrical, transformer care, solar systems
                      &amp; MSEDCL approvals powering Maharashtra’s leading
                      plants.
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <OptikButton
                        href="#services"
                        variant="light"
                        className="w-full sm:w-auto lg:h-[58px] lg:pl-7 lg:pr-4"
                      >
                        Explore Our Work
                      </OptikButton>
                      <a
                        href={`tel:${contact.phonePrimary}`}
                        className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-white/25 bg-white/10 px-5 font-display text-[13px] font-medium uppercase tracking-[0.04em] text-white backdrop-blur-md transition-colors hover:border-accent-bright hover:bg-white/20 sm:w-auto lg:h-[58px]"
                      >
                        <IconPhone className="h-4 w-4 text-accent-bright" />
                        <span>Call {contact.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Unified bottom real-metrics trust bar */}
                <div className="mt-8 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-5 lg:mt-10 lg:flex lg:items-center lg:gap-12 lg:divide-x-0">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="px-2 text-center lg:flex lg:items-baseline lg:gap-3 lg:px-0 lg:text-left"
                    >
                      <div className="font-display text-[22px] font-bold leading-none text-white lg:text-[28px]">
                        {stat.value}
                      </div>
                      <p className="mt-1 font-body text-[11px] leading-tight text-white/78 lg:mt-0 lg:text-[14px]">
                        {stat.label.replace(" of field ", " ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </StickyHeroWrapper>

        {/* Opaque overlapping surface that physically slides up over the sticky Hero (no white lip) */}
        <div className="relative z-10 rounded-t-[24px] bg-canvas shadow-[0_-20px_50px_rgba(0,0,0,0.28)] lg:rounded-t-[32px]">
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
