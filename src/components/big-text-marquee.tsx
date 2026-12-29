import Image from "next/image";

export function BigTextMarquee() {
  const phrase = "ELECTRICAL & ENERGY INFRASTRUCTURE";
  const items = [phrase, phrase, phrase, phrase];

  return (
    <section
      aria-label="Electrical and energy infrastructure highlight"
      className="relative overflow-hidden py-16 sm:py-24 md:py-32"
    >
      {/* Background infinite horizontal display ticker */}
      <div
        className="pointer-events-none relative flex items-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee-text flex items-center whitespace-nowrap">
          {items.map((text, idx) => (
            <span
              key={idx}
              className="mx-5 font-display text-[clamp(2.8rem,8.5vw,6.8rem)] font-bold uppercase leading-none tracking-[-0.02em] text-ink/90 sm:mx-8"
            >
              {text} <span className="mx-3 text-ink/25 sm:mx-4">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Two overlapping rotated photo cards:
          - Mobile (< sm): cleanly positioned right BELOW the ticker so the text stays 100% legible
          - Tablet/Desktop (sm+): centered overlapping the scrolling ticker (classic Optik layout) */}
      <div className="pointer-events-none relative z-10 mt-6 flex items-center justify-center sm:absolute sm:inset-0 sm:mt-0">
        <div className="relative h-[165px] w-[235px] sm:h-[260px] sm:w-[340px]">
          <div className="absolute left-0 top-3 h-[140px] w-[116px] -rotate-6 overflow-hidden rounded-[12px] border-2 border-canvas bg-surface shadow-sm sm:top-6 sm:h-[225px] sm:w-[178px]">
            <Image
              src="/images/optimized/transformer.webp"
              alt="Industrial transformer equipment"
              fill
              sizes="(max-width: 640px) 120px, 180px"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 h-[152px] w-[126px] rotate-6 overflow-hidden rounded-[12px] border-2 border-canvas bg-surface shadow-sm sm:bottom-2 sm:h-[245px] sm:w-[202px]">
            <Image
              src="/images/optimized/solar.webp"
              alt="Commercial rooftop solar panels"
              fill
              sizes="(max-width: 640px) 130px, 210px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
