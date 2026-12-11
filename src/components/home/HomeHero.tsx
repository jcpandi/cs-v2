"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF, REVIEW_COUNT, REVIEW_RATING } from "@/lib/site";
import { CheckIcon, GoogleG, PhoneIcon, StarIcon } from "../Icons";

const FACTS = ["Licensed & insured", "Locally owned", "Fast response", "Free estimates"];

/*
 * The four parts of a septic system, in the order the water travels. Each card carries general,
 * typical homeowner figures (not CS statistics); the EPA ones are from its SepticSmart guidance.
 */
const PARTS = [
  {
    short: "The house",
    title: "The house",
    line: "Every drain in the home empties into one line out to the tank.",
    stats: [
      { n: "300 gal", label: "a typical household's water use a day, all of it to the tank (EPA)" },
      { n: "1 line", label: "carries every sink, shower and toilet out to the tank" },
    ],
    sign: "Slow or gurgling drains usually start here.",
    service: { label: "Septic repair", href: "#service-repair" },
    img: "/photos/how-house.jpg",
    pos: "50% 60%",
  },
  {
    short: "The tank",
    title: "The tank",
    line: "Solids settle and break down; risers keep the lid easy to reach.",
    stats: [
      { n: "1,000–1,500", label: "gallons: the usual size of a home septic tank" },
      { n: "3–5 yrs", label: "how often most household tanks need pumping (EPA)" },
    ],
    sign: "Odors around the lid mean it's time for a look.",
    service: { label: "Risers & lids", href: "#service-risers" },
    img: "/photos/how-tank.jpg",
    pos: "50% 40%",
  },
  {
    short: "Pumps",
    title: "Pumps",
    line: "Where gravity can't do the job, a pump or aerobic unit moves and treats the water.",
    stats: [
      { n: "1 alarm", label: "a buzzer or light means water is rising faster than it's pumped" },
      { n: "24/7", label: "an aerobic unit's air pump runs around the clock" },
    ],
    sign: "An alarm going off? Call before using more water.",
    service: { label: "Pumps & lift stations", href: "#service-pumps" },
    img: "/photos/how-pumps.jpg",
    pos: "50% 50%",
  },
  {
    short: "Drain field",
    title: "Drain field",
    line: "Treated water spreads through gravel trenches and filters back into the soil.",
    stats: [
      { n: "20–30 yrs", label: "the typical life of a well-kept drain field" },
      { n: "0 cars", label: "keep vehicles, pools and trees off it" },
    ],
    sign: "A soggy, smelly yard means it needs attention.",
    service: { label: "Drain fields", href: "#service-drainfield" },
    img: "/photos/how-field.jpg",
    pos: "50% 55%",
  },
];

const N = PARTS.length;
const AUTOPLAY_MS = 7000;

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false); // paused while hovered or focused
  const [still, setStill] = useState(false); // prefers-reduced-motion
  const startX = useRef<number | null>(null);

  const [moved, setMoved] = useState(false); // the cross-fade plays only once the deck has moved, never on load
  const go = useCallback((i: number) => {
    setMoved(true);
    setActive(((i % N) + N) % N);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const auto = playing && !hold && !still;
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [auto, active, go]);

  const holdProps = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHold(true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setHold(false),
    onFocus: () => setHold(true),
    onBlur: (e: React.FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false);
    },
  };

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          {/* Placeholder rating and count (lib/site.ts): swap in the real Google numbers before launch */}
          <p className="rating hero__in" style={{ "--i": 0 } as React.CSSProperties}>
            <GoogleG className="rating__g" />
            <span className="visually-hidden">Google rating: </span>
            <span className="rating__stars" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} />
              ))}
            </span>
            <span className="rating__text">
              {REVIEW_RATING} · {REVIEW_COUNT} Google reviews
            </span>
          </p>

          <h1 id="hero-title" className="hero__title hero__in" style={{ "--i": 1 } as React.CSSProperties}>
            Septic repair, installs and upkeep.
          </h1>
          <p className="hero__lede hero__in" style={{ "--i": 2 } as React.CSSProperties}>
            The right fix, not the biggest job, for South Carolina homeowners.
          </p>
          <div className="hero__actions hero__in" style={{ "--i": 3 } as React.CSSProperties}>
            <a href={PHONE_HREF} className="btn btn--primary btn--lg hero__call" data-cta="hero">
              <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
            </a>
            <a href="#estimate" className="btn btn--ghost-light btn--lg" data-cta="hero" data-cta-type="estimate">
              Get a free estimate
            </a>
          </div>
          <ul className="hero__facts hero__in" style={{ "--i": 4 } as React.CSSProperties} aria-label="Why homeowners call us">
            {FACTS.map((f) => (
              <li key={f}>
                <CheckIcon className="hero__check" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* The photo: behind the hero on wide screens, set so the technician stands between the copy and the cards; a band of its own when the hero stacks */}
        <div className="hero__bg" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/hero-truck.webp"
            srcSet="/photos/hero-truck-640.webp 640w, /photos/hero-truck-sm.webp 960w, /photos/hero-truck.webp 1536w"
            sizes="(max-width: 64rem) calc(100vw - 32px), 85vw"
            alt=""
            width={1536}
            height={1024}
            fetchPriority="high"
          />
          <span className="hero__scrim" />
          <span className="hero__grain" />
        </div>

        {/* The deck: one card per part of the system, the front one in sync with the pipe below */}
        <div
          className="deck hero__in"
          data-moved={moved ? "true" : undefined}
          style={{ "--i": 3 } as React.CSSProperties}
          role="region"
          aria-roledescription="carousel"
          aria-label="Your septic system, part by part"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1);
            if (e.key === "ArrowLeft") go(active - 1);
          }}
          {...holdProps}
        >
          <div
            className="deck__stage"
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") startX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            }}
            onPointerCancel={() => (startX.current = null)}
          >
            {PARTS.map((p, i) => {
              const pos = (i - active + N) % N;
              const front = pos === 0;
              return (
                <article
                  key={p.title}
                  className="deck__card"
                  data-pos={pos}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${N}: ${p.title}`}
                  aria-hidden={!front}
                  inert={!front}
                >
                  <div className="deck__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${p.img.replace(".jpg", "")}-800.webp`}
                      srcSet={`${p.img.replace(".jpg", "")}-480.webp 480w, ${p.img.replace(".jpg", "")}-800.webp 800w`}
                      sizes="(max-width: 40rem) 90vw, 20rem"
                      alt=""
                      width={1600}
                      height={1067}
                      loading={i === 0 ? "eager" : "lazy"}
                      style={{ objectPosition: p.pos }}
                    />
                    <span className="deck__num" aria-hidden>
                      {i + 1}
                    </span>
                  </div>
                  <div className="deck__body">
                    <h2 className="deck__title">{p.title}</h2>
                    <p className="deck__line">{p.line}</p>
                    <dl className="deck__stats">
                      {p.stats.map((s) => (
                        <div key={s.n}>
                          <dt>{s.n}</dt>
                          <dd>{s.label}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="deck__sign">{p.sign}</p>
                    <a href={p.service.href} data-flash="true" className="deck__link">
                      {p.service.label}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="deck__controls">
            <button type="button" className="deck__btn" onClick={() => go(active - 1)} aria-label="Previous part">
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <p className="deck__count" aria-live={auto ? "off" : "polite"}>
              <span>{active + 1}</span> / {N}
            </p>
            <button type="button" className="deck__btn" onClick={() => go(active + 1)} aria-label="Next part">
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
            {!still && (
              <button
                type="button"
                className="deck__btn deck__play"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause the cards" : "Play the cards"}
                aria-pressed={!playing}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M9 6v12M15 6v12" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* The pipe: the circled numbers follow the front card; pressing one brings its card forward */}
      <div className="hero__pipe hero__in" style={{ "--i": 5 } as React.CSSProperties} {...holdProps}>
        <div className="container">
          <ol className="pipe" aria-label="Show a part of the system" style={{ "--fill": active / (N - 1) } as React.CSSProperties}>
            {PARTS.map((p, i) => (
              <li key={p.short}>
                <button
                  type="button"
                  className="pipe__node"
                  aria-current={i === active ? "true" : undefined}
                  data-done={i < active ? "true" : undefined}
                  onClick={() => go(i)}
                >
                  <span className="pipe__n" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="pipe__label">{p.short}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
