import Image from "next/image";
import { credentials } from "@/data/site-content";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/scroll-reveal";
import { ParallaxMedia } from "@/components/sticky-section-transition";

/**
 * Mirrors Optik's Awards & Experience 2-column split on desktop (`lg+`).
 * On mobile (`< lg`), renders as a sleek dark/black card with crisp white text
 * layered over a subtle blurred dual-photo collage.
 */
export function CredentialsSection() {
  return (
    <section className="relative z-10 bg-canvas py-20 md:py-28">
      <div className="optik-container">
        {/* Left-aligned section heading matching Services */}
        <ScrollReveal className="mb-10 flex flex-col items-start text-left md:mb-16 lg:mb-20">
          <Eyebrow>Credentials</Eyebrow>
          <h2 className="mt-4 max-w-[680px] font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold uppercase leading-[1.06] text-ink">
            Licensed Work Backed By Compliance
          </h2>
        </ScrollReveal>

        {/* 2-Column split (desktop) / Sleek dark card with subtle bg collage (mobile) */}
        <div className="relative overflow-hidden rounded-[18px] bg-[#111111] text-white lg:grid lg:grid-cols-12 lg:gap-6 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:text-ink">
          {/* Mobile-only subtle blurred dual-photo background behind dark card */}
          <div
            className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 lg:hidden"
            aria-hidden="true"
          >
            <div className="relative h-full w-full">
              <Image
                src="/images/optimized/audit.webp"
                alt=""
                fill
                sizes="50vw"
                className="object-cover opacity-35 blur-[2px]"
              />
            </div>
            <div className="relative h-full w-full">
              <Image
                src="/images/optimized/liaison.webp"
                alt=""
                fill
                sizes="50vw"
                className="object-cover opacity-35 blur-[2px]"
              />
            </div>
            {/* Rich dark scrim so white typography pops cleanly */}
            <div className="absolute inset-0 bg-black/72" />
          </div>

          {/* Desktop-only left dual photos with opposing parallax */}
          <div className="hidden items-start gap-6 lg:col-span-6 lg:grid lg:grid-cols-12">
            <ScrollReveal variant="clip-up" className="col-span-7">
              <ParallaxMedia
                offset={18}
                className="relative aspect-[304/480] overflow-hidden rounded-[12px] bg-surface-alt"
              >
                <Image
                  src="/images/optimized/audit.webp"
                  alt="Electrical system audit and safety compliance inspection"
                  fill
                  sizes="28vw"
                  className="scale-110 object-cover"
                />
              </ParallaxMedia>
            </ScrollReveal>
            <ScrollReveal
              variant="clip-up"
              delay={0.12}
              className="col-span-5"
            >
              <ParallaxMedia
                offset={-16}
                className="relative aspect-square overflow-hidden rounded-[12px] bg-surface-alt"
              >
                <Image
                  src="/images/optimized/liaison.webp"
                  alt="MSEDCL metering kiosk and statutory approval infrastructure"
                  fill
                  sizes="20vw"
                  className="scale-110 object-cover"
                />
              </ParallaxMedia>
            </ScrollReveal>
          </div>

          {/* Credentials table + 10+ Years circular badge */}
          <div className="relative z-10 flex flex-col justify-between gap-10 p-6 sm:p-8 lg:col-span-6 lg:gap-12 lg:p-0 lg:pl-6">
            <StaggerGroup
              staggerDelay={0.08}
              className="divide-y divide-white/15 border-b border-white/15 lg:divide-line lg:border-line"
            >
              {credentials.map((row) => (
                <StaggerItem key={row.title}>
                  <div className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-center sm:gap-4">
                    <div className="font-display text-[19px] font-semibold uppercase leading-snug text-white sm:col-span-6 lg:text-ink">
                      {row.title}
                    </div>
                    <div className="font-body text-[14px] font-medium tabular-nums text-white/80 sm:col-span-3 sm:text-center lg:text-ink-body">
                      {row.meta}
                    </div>
                    <div className="font-body text-[14px] text-white/70 sm:col-span-3 sm:text-right lg:text-ink-body">
                      {row.category}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Bottom badge + tagline */}
            <ScrollReveal
              delay={0.2}
              className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 font-display text-[32px] font-bold text-white lg:border-0 lg:bg-tint lg:text-ink">
                  10+
                </span>
                <span className="font-display text-[15px] font-semibold uppercase leading-tight text-white lg:text-ink">
                  Years of
                  <br />
                  Field Experience
                </span>
              </div>

              <div className="max-w-[260px]">
                <p className="font-display text-[16px] font-semibold uppercase tracking-[0.04em] text-white lg:text-ink">
                  Sunrise Engineers
                </p>
                <p className="mt-1.5 font-body text-[14px] leading-relaxed text-white/75 lg:text-ink-body">
                  Safe, compliant electrical infrastructure built for lasting
                  industrial performance.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
