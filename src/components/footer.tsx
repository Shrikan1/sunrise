import Image from "next/image";
import { contact, services } from "@/data/site-content";
import { IconArrowUpRight } from "@/components/icons";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-canvas">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden">
        {/* Blurred architectural solar-facility background */}
        <div
          className="pointer-events-none absolute inset-0 z-0 select-none"
          aria-hidden="true"
        >
          <Image
            src="/images/generated/footer-facility-cutout.webp"
            alt=""
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="scale-[1.04] object-cover object-center opacity-50 blur-[6px]"
          />
          {/* Soft canvas veil so every link stays razor-sharp & high-contrast */}
          <div className="absolute inset-0 bg-canvas/52" />
          {/* Top fade blending cleanly from the contact section above */}
          <div
            className="absolute inset-x-0 top-0 h-20"
            style={{
              background:
                "linear-gradient(180deg, #f7f7f7 0%, rgba(247,247,247,0) 100%)",
            }}
          />
        </div>

        {/* Balanced full-width footer grid utilizing space cleanly */}
        <div className="optik-container relative z-20 pt-14 pb-6 md:pt-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand + Mission */}
            <div className="lg:col-span-3">
              <a
                href="#home"
                className="inline-flex items-center gap-2.5"
                aria-label="Sunrise Engineers back to top"
              >
                <Image
                  src="/images/optimized/sunrise-mark.webp"
                  alt="Sunrise Engineers logo"
                  width={34}
                  height={34}
                  unoptimized
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <span className="font-display text-[22px] font-bold uppercase tracking-[-0.02em] text-ink">
                  SUNRISE<span className="text-accent">.</span>
                </span>
              </a>
              <p className="mt-4 max-w-[260px] font-body text-[14px] font-medium leading-relaxed text-ink-heading">
                Government-licensed electrical contractor delivering industrial
                power, transformers, solar energy &amp; MSEDCL compliance across
                Maharashtra.
              </p>
              <span className="mt-4 inline-flex items-center rounded-full border border-ink/20 bg-surface/70 px-3 py-1 font-display text-[11px] font-medium uppercase tracking-[0.04em] text-ink backdrop-blur-xs">
                Save Electricity · Better Tomorrow
              </span>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-ink">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  ["Home", "#home"],
                  ["About Us", "#about"],
                  ["Services", "#services"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="font-display text-[14px] font-medium uppercase tracking-[0.02em] text-ink-heading transition-colors hover:text-ink"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* All 6 Capabilities */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-ink">
                Capabilities
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <a
                      href="#services"
                      className="font-display text-[13px] font-medium uppercase tracking-[0.02em] text-ink-heading transition-colors hover:text-ink"
                    >
                      {service.number} · {service.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit + Connect + Hours */}
            <div className="lg:col-span-4 lg:text-right">
              <h3 className="font-display text-[14px] font-semibold uppercase tracking-[0.04em] text-ink">
                Visit &amp; Connect
              </h3>
              <a
                href={`tel:${contact.phonePrimary}`}
                className="mt-4 block font-display text-[18px] font-bold uppercase text-ink hover:text-ink-body"
              >
                {contact.phoneDisplay}
              </a>
              <p className="mt-0.5 font-body text-[13px] font-medium text-ink-body">
                {contact.phoneSecondary}
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2.5 block font-display text-[13px] font-semibold uppercase text-ink hover:text-ink-body"
              >
                {contact.email}
              </a>
              <a
                href={`mailto:${contact.salesEmail}`}
                className="mt-0.5 block font-body text-[13px] font-medium text-ink-heading hover:text-ink"
              >
                {contact.salesEmail}
              </a>
              <p className="mt-3 font-body text-[13px] font-medium leading-relaxed text-ink-heading lg:ml-auto lg:max-w-[290px]">
                {contact.addressShort}
              </p>
              <a
                href={contact.map}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-display text-[12px] font-semibold uppercase tracking-[0.04em] text-ink hover:text-ink-body"
              >
                <span>Get Directions</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Compact legal + back-to-top bar filling space cleanly */}
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink/15 pt-5 text-[12px] font-medium text-ink-heading sm:flex-row sm:items-center">
            <span>© {year} Sunrise Engineers. All Rights Reserved.</span>
            <span className="tabular-nums">
              Licence {contact.licenceNo} · GST {contact.gstNo}
            </span>
            <a
              href="#home"
              className="font-display text-[12px] font-semibold uppercase tracking-[0.04em] text-ink hover:text-ink-body"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

        {/* Oversized wordmark anchored cleanly along the bottom */}
        <div
          className="pointer-events-none relative z-10 flex items-end justify-center pt-4 pb-2 select-none md:pt-8 md:pb-4"
          aria-hidden="true"
        >
          <span className="font-display text-[clamp(4.4rem,17.2vw,15.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.03em] text-ink/85">
            SUNRISE<span className="text-accent">.</span>
          </span>
        </div>

        {/* Soft bottom fade to #f7f7f7 canvas */}
        <div
          className="bottom-fade-mask pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[26%]"
          aria-hidden="true"
        />
      </div>
    </footer>
  );
}
