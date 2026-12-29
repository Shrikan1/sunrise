"use client";

import Image from "next/image";
import { clients } from "@/data/site-content";

export function ClientsMarquee() {
  const loop = [...clients, ...clients];

  return (
    <section className="clients clients-marquee" id="clients">
      <div className="client-banner">
        <div className="client-banner-copy">
          <span className="client-banner-kicker">TRUSTED BY INDUSTRY</span>
          <h2>Together, we power progress.</h2>
          <p>Trusted by 50+ leading industries across Maharashtra.</p>
        </div>
        <div className="marquee-window" aria-label="Trusted Sunrise Engineers clients">
          <div className="marquee-track">
            {loop.map((client, index) => (
              <div className={`client-logo${/\.(?:gif|jpe?g)$/i.test(client.logo) ? " client-logo-card" : ""}`} key={`${client.name}-${index}`} aria-hidden={index >= clients.length}>
                <Image src={client.logo} alt={index < clients.length ? `${client.name} logo` : ""} width={150} height={65} unoptimized />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
