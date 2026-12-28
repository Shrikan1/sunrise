import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero hero-editorial" id="home">
      <Image className="hero-photo" src="/images/heroMain.jpg" alt="Power transmission lines at sunrise" fill priority sizes="100vw" />
      <div
        className="hero-shade"
        style={{
          background:
            "linear-gradient(90deg, rgba(6, 10, 12, .28) 0%, rgba(6, 10, 12, .14) 58%, rgba(6, 10, 12, .08) 100%), linear-gradient(0deg, rgba(6, 10, 12, .28) 0%, rgba(6, 10, 12, .03) 55%, rgba(6, 10, 12, .05) 100%)",
        }}
      />
      <div className="wrap hero-content">
        <div className="eyebrow light">Government licensed electrical contractor · Pune</div>
        <h1>Powering<br />Maharashtra’s<br /><em>industry.</em></h1>
        <div className="hero-bottom"><p>Electrical infrastructure, renewable energy and technical services for the people who keep business moving.</p><div className="hero-actions"><a className="hero-cta-light" href="#contact">Start a conversation <span>↗</span></a><a className="hero-cta-outline" href="#services">Explore our services <span>↓</span></a></div></div>
      </div>
      <a className="hero-index" href="#about">Scroll to discover <span>↓</span></a>
    </section>
  );
}
