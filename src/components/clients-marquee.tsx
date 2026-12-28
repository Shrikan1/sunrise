"use client";

import Image from "next/image";
import { clients } from "@/data/site-content";

export function ClientsMarquee() {
  const loop = [...clients, ...clients];

  return (
    <section className="clients clients-marquee" id="clients">
      <div className="wrap clients-head"><div><div className="eyebrow"><span className="eyebrow-line" /> TRUSTED BY INDUSTRY</div><h2>In good company.</h2></div><p>Trusted by 50+ leading industries<br />across Maharashtra.</p></div>
      <div className="marquee-window"><div className="marquee-track">{loop.map((client, index) => <div className="client-logo" key={`${client.name}-${index}`} aria-hidden={index >= clients.length}><Image src={client.logo} alt={index < clients.length ? `${client.name} logo` : ""} width={150} height={65} unoptimized /></div>)}</div></div>
    </section>
  );
}
