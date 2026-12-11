"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Photo-led "How a septic system works".
 * Desktop: the section pins; all four steps sit on the left with the progress rail and dots,
 * and the photo on the right swaps as you scroll through the steps.
 * Mobile: the photo sticks under the header while the steps scroll past it.
 * Photos: Pexels (free licence), see README.
 */
const STEPS = [
  {
    n: "01",
    title: "It starts at the house",
    body: "Every drain in your home empties into one line out to the tank. Slow drains or gurgling pipes usually start here.",
    services: ["Septic Repair"],
    img: "/photos/how-house.jpg",
    alt: "Two-storey house with a covered porch and a wide green lawn",
    pos: "50% 60%",
  },
  {
    n: "02",
    title: "The tank does the heavy lifting",
    body: "Solids settle and break down in the tank. Risers and lids keep it easy to reach for pumping and inspection.",
    services: ["Septic Repair", "Risers & Lids", "New Septic Systems"],
    img: "/photos/how-tank.jpg",
    alt: "Worker setting a concrete tank section into an excavated hole",
    pos: "50% 45%",
  },
  {
    n: "03",
    title: "Pumps keep it moving",
    body: "Where gravity can't do the job, pumps, lift stations or an aerobic unit push and treat the water before it moves on.",
    services: ["Pumps & Lift Stations", "Aerobic Systems"],
    img: "/photos/how-pumps.jpg",
    alt: "Underground pipework and fittings exposed in an open trench",
    pos: "50% 50%",
  },
  {
    n: "04",
    title: "The drain field finishes the job",
    body: "Treated water spreads through gravel trenches and filters back into the soil. A soggy, smelly yard means it needs attention.",
    services: ["Drain Fields"],
    img: "/photos/how-field.jpg",
    alt: "Freshly dug drain field trench lined with gravel in a suburban lot",
    pos: "50% 55%",
  },
];

export default function HowItWorksPhotos() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const bar = root.current!.querySelector<HTMLElement>(".hp-bar")!;

      // Intro: heading, photo and steps ease in the first time the section comes into view.
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" }, (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const r = desktop ? 28 : 0;
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
        });
        tl.from(".hp-in-eyebrow", { x: -30, autoAlpha: 0, duration: 0.6 })
          .from(".hp-in-line", { yPercent: 60, autoAlpha: 0, skewY: 4, duration: 0.9, stagger: 0.14 }, "-=0.35")
          .fromTo(
            ".hp-in-frame",
            { clipPath: `inset(14% 12% 14% 12% round ${r}px)` },
            { clipPath: `inset(0% 0% 0% 0% round ${r}px)`, duration: 1.3, ease: "expo.out", clearProps: "clipPath" },
            0.15
          )
          .from(".hp-in-zoom", { scale: 1.25, duration: 1.6, ease: "expo.out", clearProps: "transform" }, 0.15)
          .from(".hp-in-rail", { scaleY: 0, duration: 0.9, ease: "power2.inOut" }, 0.55)
          .from(".hp-in-step", { x: -36, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, 0.6)
          .from(".hp-in-cap", { y: 24, autoAlpha: 0, duration: 0.7 }, 0.95);
      });

      // Desktop: pin the whole section and step through the four points.
      mm.add("(min-width: 1024px)", () => {
        const last = STEPS.length - 1;
        const st = ScrollTrigger.create({
          trigger: ".hp-pin",
          start: "top top",
          end: "+=260%",
          pin: true,
          anticipatePin: 1,
          snap: { snapTo: (v) => Math.round(v * last) / last, duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
          onUpdate: (self) => {
            gsap.set(bar, { scaleY: 0.08 + 0.92 * self.progress });
            setActive(Math.min(last, Math.round(self.progress * last)));
          },
        });
        gsap.set(bar, { scaleY: 0.08 });
        return () => st.kill();
      });

      // Mobile / tablet: each step becomes active as it passes the middle of the screen.
      mm.add("(max-width: 1023.98px)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".hp-step");
        const triggers = items.map((el, i) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (self) => self.isActive && setActive(i),
          })
        );
        const prog = ScrollTrigger.create({
          trigger: ".hp-list",
          start: "top 62%",
          end: "bottom 62%",
          onUpdate: (self) => gsap.set(bar, { scaleY: self.progress }),
        });
        gsap.set(bar, { scaleY: 0 });
        return () => {
          triggers.forEach((t) => t.kill());
          prog.kill();
        };
      });
    },
    { scope: root }
  );

  return (
    <section
      id="how"
      data-scroll-offset="0"
      ref={root}
      className="relative bg-cream text-ink"
      style={{ backgroundImage: "linear-gradient(to bottom, var(--color-paper), var(--color-cream) 240px)" }}
    >
      <div className="hp-pin relative lg:flex lg:h-[100svh] lg:items-center">
        <div className="mx-auto grid w-full max-w-7xl gap-x-14 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-6 lg:pb-0 lg:pt-20">
          {/* Heading */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="hp-in-eyebrow mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hi-2">How a septic system works</p>
            <h2 className="font-display text-forest text-5xl font-extrabold uppercase italic leading-[0.88] sm:text-6xl lg:text-[4.25rem]">
              <span className="hp-in-line inline-block">Out of sight.</span>{" "}
              <span className="hp-in-line inline-block text-forest/35">Never out of mind.</span>
            </h2>
          </div>

          {/* Photo (sticky on mobile, pinned with the section on desktop) */}
          <div className="sticky top-[68px] z-10 -mx-5 mt-8 self-start sm:-mx-8 lg:static lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0">
            <div className="hp-in-frame relative h-[36svh] overflow-hidden bg-forest/10 shadow-[0_30px_60px_-35px_rgba(20,34,28,0.55)] sm:h-[44svh] lg:h-[min(76svh,700px)] lg:rounded-[28px]">
              <div className="hp-in-zoom absolute inset-0">
              {STEPS.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.img}
                  src={s.img}
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  style={{ objectPosition: s.pos }}
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                    i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                  }`}
                />
              ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest/75 to-transparent" />
              <div className="hp-in-cap absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white lg:bottom-7 lg:left-8 lg:right-8">
                <div className="min-w-0">
                  <span className="block font-display text-5xl font-extrabold italic leading-none text-hi lg:text-7xl">{STEPS[active].n}</span>
                  <span className="mt-1 block truncate font-display text-xl font-bold uppercase italic tracking-wide lg:text-2xl">{STEPS[active].title}</span>
                </div>
                <span className="shrink-0 pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  {active + 1} / {STEPS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Steps: all four visible, the active one highlighted */}
          <div className="relative mt-8 lg:col-start-1 lg:row-start-2 lg:self-start lg:mt-8">
            <ol className="hp-list relative space-y-2 pl-9 lg:space-y-1">
              {/* progress rail */}
              <span className="hp-in-rail absolute bottom-3 left-[5px] top-3 w-px origin-top bg-ink/10" aria-hidden />
              <span className="hp-bar absolute bottom-3 left-[5px] top-3 w-px origin-top bg-hi" aria-hidden />
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <li
                    key={s.n}
                    className={`hp-step relative rounded-2xl transition-opacity duration-500 motion-reduce:transition-none ${on ? "opacity-100" : "opacity-40"}`}
                    aria-current={on ? "step" : undefined}
                  >
                    <div className="hp-in-step relative py-4 lg:py-3">
                    <span
                      className={`absolute -left-9 top-[1.35rem] h-3 w-3 rounded-full transition-[background-color,transform] duration-300 lg:top-[1.3rem] ${
                        on ? "scale-[1.3] bg-hi" : "bg-ink/20"
                      }`}
                      aria-hidden
                    />
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-extrabold italic leading-none text-hi-2">{s.n}</span>
                      <h3 className="font-display text-forest text-2xl font-extrabold uppercase italic leading-tight sm:text-3xl">{s.title}</h3>
                    </div>
                    {/* Desktop: only the active step opens up, so all four fit on screen */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                        on ? "lg:grid-rows-[1fr]" : "lg:grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-2 max-w-md text-base leading-relaxed text-muted lg:text-[17px]">{s.body}</p>
                        <div className="mt-3 flex flex-wrap gap-2 pb-1">
                          {s.services.map((sv) => (
                            <span
                              key={sv}
                              className="rounded-full border border-hi/40 bg-hi/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-hi-2"
                            >
                              {sv}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
