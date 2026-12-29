import Image from "next/image";
import { clients } from "@/data/site-content";

export function PartnerMarquee() {
  const repeated = [...clients, ...clients];

  return (
    <div className="relative z-20 mt-0 overflow-x-clip lg:-mt-14 lg:py-4">
      <section
        aria-label="Trusted industrial clients"
        className="w-full overflow-hidden rounded-t-[24px] bg-dark-solid py-12 text-white lg:-ml-[2%] lg:w-[104%] lg:rounded-none lg:bg-dark-surface lg:py-16 lg:-rotate-1"
      >
        {/* Keep inner content level relative to the band */}
        <div className="optik-container lg:rotate-1">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.6rem,2.5vw,2.15rem)] font-semibold uppercase leading-[1.15] text-white">
                Our Valuable Customers
              </h2>
              <p className="mt-2.5 font-body text-[16px] leading-relaxed text-white/75">
                Trusted by leading industries across Maharashtra
              </p>
            </div>

            <div
              className="relative overflow-hidden lg:col-span-7"
              style={{
                maskImage:
                  "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            >
              <div className="animate-marquee-logos flex items-center gap-10">
                {repeated.map((client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    aria-hidden={idx >= clients.length}
                    className="flex h-14 w-28 shrink-0 items-center justify-center rounded-[8px] bg-white px-3 py-2 opacity-90 transition-opacity duration-200 hover:opacity-100"
                  >
                    <Image
                      src={client.logo}
                      alt={idx < clients.length ? `${client.name} logo` : ""}
                      width={100}
                      height={44}
                      unoptimized
                      className="max-h-9 w-auto max-w-full object-contain grayscale contrast-125"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
