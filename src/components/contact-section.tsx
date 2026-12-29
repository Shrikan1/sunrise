import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/scroll-reveal";
import { IconArrowUpRight } from "@/components/icons";
import { contact } from "@/data/site-content";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-20 bg-canvas pt-20 md:pt-28"
    >
      <div className="optik-container">
        <ScrollReveal className="mb-10 md:mb-12">
          <Eyebrow>Start a Conversation</Eyebrow>
          <h2 className="mt-4 max-w-[780px] font-display text-[clamp(2.3rem,4.6vw,4rem)] font-bold uppercase leading-[1.0] text-ink">
            Talk to Our Engineering Team Today.
          </h2>
          <p className="mt-4 max-w-[560px] font-body text-[17px] leading-[1.6] text-ink-body">
            Reach out for project enquiries, Annual Maintenance Contracts,
            statutory audits, or immediate 24/7 breakdown assistance.
          </p>
        </ScrollReveal>

        {/* Sleek black 4-column contact info card with white text */}
        <StaggerGroup
          staggerDelay={0.07}
          className="mb-10 grid grid-cols-1 gap-8 rounded-[18px] bg-[#111111] p-7 text-white sm:p-9 md:mb-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:p-10"
        >
          <StaggerItem>
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.06em] text-white/55">
              Phone Lines
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={`tel:${contact.phonePrimary}`}
                className="font-display text-[20px] font-semibold uppercase text-white transition-colors hover:text-amber-300"
              >
                {contact.phoneDisplay}
              </a>
              <CopyButton
                dark
                value={contact.phonePrimary}
                label="phone number"
              />
            </div>
            <p className="mt-1.5 font-body text-[14px] text-white/75">
              {contact.phoneSecondary}
            </p>
          </StaggerItem>

          <StaggerItem>
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.06em] text-white/55">
              Email
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="break-all font-display text-[15px] font-semibold uppercase text-white transition-colors hover:text-amber-300"
              >
                {contact.email}
              </a>
              <CopyButton dark value={contact.email} label="email address" />
            </div>
            <a
              href={`mailto:${contact.salesEmail}`}
              className="mt-1.5 block break-all font-body text-[14px] text-white/75 transition-colors hover:text-white"
            >
              {contact.salesEmail}
            </a>
          </StaggerItem>

          <StaggerItem>
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.06em] text-white/55">
              Office Address
            </h3>
            <p className="mt-3 font-body text-[14px] leading-relaxed text-white/80">
              {contact.address}
            </p>
            <a
              href={contact.map}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 font-display text-[12px] uppercase tracking-[0.04em] text-white transition-colors hover:text-amber-300"
            >
              <span>Get Directions</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </StaggerItem>

          <StaggerItem>
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.06em] text-white/55">
              Hours &amp; Licence
            </h3>
            <p className="mt-3 font-body text-[14px] leading-relaxed text-white/80">
              {contact.hours}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 font-body text-[13px] text-white/75">
              <span>Licence: {contact.licenceNo}</span>
              <CopyButton
                dark
                value={contact.licenceNo}
                label="licence number"
              />
            </div>
            <p className="mt-1.5 font-body text-[13px] text-white/65">
              GST: {contact.gstNo}
            </p>
          </StaggerItem>
        </StaggerGroup>
      </div>

      {/* Full-bleed photo backdrop with floating white Optik contact form card */}
      <div className="relative overflow-hidden py-16 md:py-24">
        <Image
          src="/images/optimized/hero-main.webp"
          alt="High-voltage power transmission lines at sunrise"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/42" aria-hidden="true" />
        <ScrollReveal
          variant="fade-up"
          duration={0.75}
          className="optik-container relative z-10 flex justify-center"
        >
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
