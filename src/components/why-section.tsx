"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WHY_ITEMS = [
  {
    num: "01",
    title: "Quick, safe & sure service",
    body: "24-hour emergency response for urgent electrical needs.",
  },
  {
    num: "02",
    title: "Licensed & compliant",
    body: "Government-licensed work guided by regulations and safety standards.",
  },
  {
    num: "03",
    title: "Experienced professionals",
    body: "Skilled technicians with deep, hands-on industry experience.",
  },
  {
    num: "04",
    title: "Quality materials & equipment",
    body: "Carefully selected materials and current equipment for every project.",
  },
  {
    num: "05",
    title: "Transparent pricing",
    body: "Competitive, straightforward pricing with no hidden surprises.",
  },
  {
    num: "06",
    title: "Complete project management",
    body: "End-to-end handling from planning and execution to maintenance.",
  },
];

/* ─── Isometric switchgear SVG ─────────────────────────────────────────────
   Six layers, each corresponding to one WHY_ITEMS entry, that compose into
   an isometric electrical switchgear / substation panel.  Each layer carries
   a data-layer="N" attribute (1-based) so the parent can show/hide via CSS.
   ─────────────────────────────────────────────────────────────────────────── */
function SubstationSVG({ active }: { active: number }) {
  return (
    <svg
      viewBox="0 0 420 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="why-iso-svg"
      style={{ overflow: "visible" }}
    >
      {/* ── isometric helpers ──────────────────────────────────────────────
          ISO transform: X-axis → (cos30°, sin30°) = (0.866, 0.5)
                         Y-axis → (−cos30°, sin30°) = (−0.866, 0.5)
                         Z-axis → (0, −1)
          Origin placed at (210, 310) so the base platform centres nicely.
      ──────────────────────────────────────────────────────────────────── */}

      <g transform="translate(210 310)">

        {/* ── LAYER 1: Concrete base plinth ───────────────────────────── */}
        <g
          className="iso-layer"
          data-layer="1"
          style={{ opacity: active >= 1 ? 1 : 0, transition: "opacity .55s ease" }}
        >
          {/* Top face */}
          <polygon
            points="0,-14 103,-65 0,-116 -103,-65"
            fill={active >= 1 ? "#b8e858" : "#1e3d2a"}
            style={{ transition: "fill .55s ease" }}
          />
          {/* Right face */}
          <polygon points="103,-65 103,-45 0,6 0,-14" fill="#0a1f15" />
          {/* Left face */}
          <polygon points="-103,-65 -103,-45 0,6 0,-14" fill="#112a1c" />
          {/* Rim highlight on top */}
          <polygon
            points="0,-16 101,-66 0,-114 -101,-66"
            fill="none"
            stroke={active >= 1 ? "#d4f06a" : "#1e3d2a"}
            strokeWidth="1"
            style={{ transition: "stroke .55s ease" }}
          />
        </g>

        {/* ── LAYER 2: Main switchgear cabinet body ────────────────────── */}
        <g
          className="iso-layer"
          data-layer="2"
          style={{ opacity: active >= 2 ? 1 : 0, transition: "opacity .55s .08s ease" }}
        >
          {/* Top face */}
          <polygon points="0,-120 80,-160 0,-200 -80,-160" fill="#1a3828" />
          {/* Right face – main panel */}
          <polygon points="80,-160 80,-50 0,-10 0,-120" fill="#0f2318" />
          {/* Left face */}
          <polygon points="-80,-160 -80,-50 0,-10 0,-120" fill="#142d20" />
          {/* Panel face details – right side door lines */}
          <line x1="80" y1="-130" x2="0" y2="-90" stroke="#243d2e" strokeWidth="1.2" />
          <line x1="80" y1="-100" x2="0" y2="-60" stroke="#243d2e" strokeWidth="1.2" />
          {/* Top rim */}
          <polygon
            points="0,-122 78,-161 0,-198 -78,-161"
            fill="none"
            stroke={active >= 2 ? "#b8e858" : "#1a3828"}
            strokeWidth="1.2"
            style={{ transition: "stroke .55s ease" }}
          />
          {/* Cabinet label plate */}
          <polygon points="30,-170 60,-185 30,-200 0,-185" fill={active >= 2 ? "#b8e858" : "#1a3828"} style={{ transition: "fill .55s ease" }} />
        </g>

        {/* ── LAYER 3: Bus-bars / horizontal conductors ─────────────────── */}
        <g
          className="iso-layer"
          data-layer="3"
          style={{ opacity: active >= 3 ? 1 : 0, transition: "opacity .55s .16s ease" }}
        >
          {/* Three iso-projected horizontal bars running left-right */}
          {[0, 20, 40].map((dz, i) => (
            <g key={i} transform={`translate(0,${-dz})`}>
              {/* Top face of bar */}
              <polygon points="0,-204 80,-244 0,-250 -80,-244" fill="#2a4e38" />
              {/* Right face */}
              <polygon points="80,-244 80,-238 0,-244 0,-238" fill="#1a3828" />
              {/* Left face */}
              <polygon points="-80,-244 -80,-238 0,-244 0,-238" fill="#203c2c" />
              {/* Active highlight stripe */}
              <polygon
                points="0,-203 78,-242 0,-248 -78,-242"
                fill="none"
                stroke={active >= 3 ? "#b8e858" : "transparent"}
                strokeWidth="1"
                strokeOpacity="0.6"
                style={{ transition: "stroke .55s ease" }}
              />
            </g>
          ))}
        </g>

        {/* ── LAYER 4: Circuit-breaker towers ──────────────────────────── */}
        <g
          className="iso-layer"
          data-layer="4"
          style={{ opacity: active >= 4 ? 1 : 0, transition: "opacity .55s .24s ease" }}
        >
          {[-55, 0, 55].map((dx, i) => (
            <g key={i} transform={`translate(${dx},0)`}>
              {/* Tower body top */}
              <polygon points="0,-220 20,-230 0,-240 -20,-230" fill="#1f4030" />
              {/* Tower right */}
              <polygon points="20,-230 20,-170 0,-160 0,-220" fill="#122a1e" />
              {/* Tower left */}
              <polygon points="-20,-230 -20,-170 0,-160 0,-220" fill="#19382a" />
              {/* Insulator stack – 3 rings */}
              {[0, 14, 28].map((ry, ri) => (
                <ellipse
                  key={ri}
                  cx={dx > 0 ? 10 : dx < 0 ? -10 : 0}
                  cy={-310 + ry + i * 2}
                  rx="8"
                  ry="4"
                  fill={active >= 4 ? "#b8e858" : "#1f4030"}
                  style={{ transition: "fill .55s ease" }}
                />
              ))}
              {/* Stem */}
              <line
                x1={dx > 0 ? 10 : dx < 0 ? -10 : 0}
                y1="-240"
                x2={dx > 0 ? 10 : dx < 0 ? -10 : 0}
                y2="-290"
                stroke={active >= 4 ? "#b8e858" : "#1f4030"}
                strokeWidth="2"
                style={{ transition: "stroke .55s ease" }}
              />
            </g>
          ))}
        </g>

        {/* ── LAYER 5: HV cable trunking / conduit runs ─────────────────── */}
        <g
          className="iso-layer"
          data-layer="5"
          style={{ opacity: active >= 5 ? 1 : 0, transition: "opacity .55s .32s ease" }}
        >
          {/* Main cable tray – top */}
          <polygon points="0,-260 103,-311 0,-320 -103,-311" fill="#2a4a35" />
          {/* Right side */}
          <polygon points="103,-311 103,-295 0,-304 0,-260" fill="#173022" />
          {/* Left side */}
          <polygon points="-103,-311 -103,-295 0,-304 0,-260" fill="#1e3a2a" />
          {/* Cable bundles – right run */}
          {[0, 8, 16].map((offset, i) => (
            <line
              key={i}
              x1={40 + offset}
              y1="-270"
              x2={103}
              y2="-300"
              stroke={active >= 5 ? "#b8e858" : "#1f4030"}
              strokeWidth="1.5"
              strokeOpacity="0.7"
              style={{ transition: "stroke .55s ease" }}
            />
          ))}
          {/* Cable bundles – left run */}
          {[0, 8, 16].map((offset, i) => (
            <line
              key={i}
              x1={-40 - offset}
              y1="-270"
              x2={-103}
              y2="-300"
              stroke={active >= 5 ? "#b8e858" : "#1f4030"}
              strokeWidth="1.5"
              strokeOpacity="0.7"
              style={{ transition: "stroke .55s ease" }}
            />
          ))}
        </g>

        {/* ── LAYER 6: HV terminals & overhead line connectors ──────────── */}
        <g
          className="iso-layer"
          data-layer="6"
          style={{ opacity: active >= 6 ? 1 : 0, transition: "opacity .55s .40s ease" }}
        >
          {/* Three terminal posts */}
          {[-70, 0, 70].map((dx, i) => {
            const baseY = -295 - i * 4;
            return (
              <g key={i} transform={`translate(${dx},0)`}>
                {/* Post */}
                <line x1="0" y1={baseY} x2="0" y2={baseY - 48} stroke="#b8e858" strokeWidth="2.5" />
                {/* Cap */}
                <ellipse cx="0" cy={baseY - 48} rx="6" ry="3" fill="#b8e858" />
                {/* Overhead wire to neighbour */}
                {i < 2 && (
                  <path
                    d={`M 0 ${baseY - 44} Q ${35} ${baseY - 60} ${70} ${baseY - 4 - 44}`}
                    stroke="#b8e858"
                    strokeWidth="1"
                    fill="none"
                    strokeOpacity="0.7"
                  />
                )}
                {/* Corona ring */}
                <ellipse cx="0" cy={baseY - 32} rx="9" ry="4.5" fill="none" stroke="#b8e858" strokeWidth="1" strokeOpacity="0.5" />
              </g>
            );
          })}

          {/* Ground glow pulse ring */}
          <ellipse cx="0" cy="-14" rx="115" ry="20" fill="none" stroke="#b8e858" strokeWidth="0.8" strokeOpacity="0.18">
            <animate attributeName="r" values="115;130;115" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.18;0.06;0.18" dur="3s" repeatCount="indefinite" />
          </ellipse>

          {/* "SUNRISE ENGINEERS" label at base */}
          <text
            x="0"
            y="22"
            textAnchor="middle"
            fontFamily="'DM Sans', sans-serif"
            fontSize="7"
            fill="#b8e858"
            letterSpacing="2.5"
            fontWeight="700"
          >
            SUNRISE ENGINEERS
          </text>
        </g>

      </g>
    </svg>
  );
}

/* ── Engineering HUD overlay ─────────────────────────────────────────────── */
function HUDOverlay({ active }: { active: number }) {
  return (
    <div className="why-hud" aria-hidden="true">
      <span className="why-hud-label">ENGINEERING VIEW</span>
      <span className="why-hud-index">0{active} / 06</span>
      <div className="why-hud-dots">
        {WHY_ITEMS.map((_, i) => (
          <span key={i} className={`why-hud-dot${active >= i + 1 ? " active" : ""}`} />
        ))}
      </div>
      {/* corner tick marks */}
      <span className="why-hud-corner why-hud-tl" />
      <span className="why-hud-corner why-hud-tr" />
      <span className="why-hud-corner why-hud-bl" />
      <span className="why-hud-corner why-hud-br" />
    </div>
  );
}

/* ── Main exported component ─────────────────────────────────────────────── */
export function WhySection() {
  const [active, setActive] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const userInteracted = useRef(false);

  /* Auto-advance: cycle 1→6→1→… continuously */
  function startAutoPlay() {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      if (!userInteracted.current) {
        setActive((prev) => (prev % 6) + 1);
      }
    }, 2200);
  }

  useEffect(() => {
    startAutoPlay();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ScrollTrigger: when section enters view, reset to 1 and restart */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      onEnter: () => {
        userInteracted.current = false;
        setActive(1);
        startAutoPlay();
      },
      onLeave: () => {
        if (autoRef.current) clearInterval(autoRef.current);
      },
      onLeaveBack: () => {
        if (autoRef.current) clearInterval(autoRef.current);
      },
      onEnterBack: () => {
        userInteracted.current = false;
        setActive(1);
        startAutoPlay();
      },
    });

    return () => trigger.kill();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleItemClick(index: number) {
    userInteracted.current = true;
    setActive(index + 1);
    /* Resume autoplay after 6 s of inactivity */
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setActive((prev) => (prev % 6) + 1);
    }, 2200);
  }

  return (
    <section className="why-split section-pad" id="why" ref={sectionRef}>
      <div className="wrap why-split-inner">

        {/* ── LEFT: sticky text column ──────────────────────────────────── */}
        <div className="why-split-text">
          <div className="why-split-header">
            <div className="eyebrow light">
              <span className="eyebrow-line" />
              THE SUNRISE DIFFERENCE
            </div>
            <h2>
              Why choose<br />
              <em>Sunrise?</em>
            </h2>
            <p className="why-split-intro">
              A dependable partner from the first conversation through
              commissioning and beyond.
            </p>
          </div>

          <ul className="why-split-list" ref={listRef}>
            {WHY_ITEMS.map((item, i) => (
              <li
                key={item.num}
                className={`why-split-item${active === i + 1 ? " is-active" : active > i + 1 ? " is-done" : ""}`}
                onClick={() => handleItemClick(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleItemClick(i); }}
                aria-pressed={active === i + 1}
              >
                <span className="why-item-num">{item.num}</span>
                <div className="why-item-body">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
                <span className="why-item-tick" aria-hidden="true">
                  {active > i + 1 ? "✓" : ""}
                </span>
              </li>
            ))}
          </ul>

          <a className="button button-lime why-split-cta" href="#contact">
            Let&rsquo;s talk about your project{" "}
            <span aria-hidden="true" className="arrow">↗</span>
          </a>
        </div>

        {/* ── RIGHT: isometric build visualisation ──────────────────────── */}
        <div className="why-split-visual">
          <div className="why-visual-frame">
            <HUDOverlay active={active} />
            <SubstationSVG active={active} />
            <div className="why-visual-caption">
              <span className="why-visual-num">0{active}</span>
              <div>
                <strong>{WHY_ITEMS[active - 1].title}</strong>
                <span>ISOMETRIC ENGINEERING VIEW</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
