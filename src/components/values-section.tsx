import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrollytellingMission } from "@/components/scrollytelling-mission";
import { CorePrinciplesGrid } from "@/components/core-principles-grid";
import { ScrollReveal } from "@/components/scroll-reveal";

export function ValuesSection() {
  return (
    <section className="relative z-10 bg-canvas py-16 md:py-24">
      <div className="optik-container">
        {/* Scroll-driven word-by-word Mission Scrollytelling */}
        <ScrollytellingMission />

        {/* 4-Card Core Principles with scrubbed cascading scroll-triggered reveal */}
        <ScrollReveal className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <Eyebrow>Core Principles</Eyebrow>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[1.08] text-ink">
              Built on Discipline &amp; Care
            </h2>
          </div>
          <p className="max-w-[360px] font-body text-[16px] leading-relaxed text-ink-body">
            Every connection, panel upgrade, and statutory submission follows
            four non-negotiable engineering standards.
          </p>
        </ScrollReveal>

        <CorePrinciplesGrid />
      </div>
    </section>
  );
}
