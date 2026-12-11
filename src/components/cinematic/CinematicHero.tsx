"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { requestEstimate } from "../Services";
import { PhoneIcon, ShieldIcon } from "../Icons";
import CutawaySvg from "./CutawaySvg";
import CineCursor from "./CineCursor";
import { useMagnetic } from "./useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Cinematic hero + scroll-driven dive underground.
 *
 * Motion mode (prefers-reduced-motion: no-preference): the stage pins, the camera pushes in on the
 * tank lid in the photo, the lid "opens" into a dusk cut-away of the septic system, and the four
 * parts are revealed one by one, each tied to the services that look after it.
 *
 * Reduced motion / no JS: a normal hero followed by the cut-away with every step listed.
 * Copy for the steps comes from the live site's "How a septic system works" section.
 */

const STEPS = [
  {
    n: "01",
    title: "It starts at the house",
    body: "Every drain in your home empties into one line out to the tank. Slow drains or gurgling pipes usually start here.",
    services: [{ label: "Septic Repair", href: "#service-repair" }],
  },
  {
    n: "02",
    title: "The tank does the heavy lifting",
    body: "Solids settle and break down in the tank. Risers and lids keep it easy to reach for pumping and inspection.",
    services: [
      { label: "Septic Repair", href: "#service-repair" },
      { label: "Risers & Lids", href: "#service-risers" },
      { label: "New Septic Systems", href: "#service-new" },
    ],
  },
  {
    n: "03",
    title: "Pumps keep it moving",
    body: "Where gravity can't do the job, pumps, lift stations or an aerobic unit push and treat the water before it moves on.",
    services: [
      { label: "Pumps & Lift Stations", href: "#service-pumps" },
      { label: "Aerobic Systems", href: "#service-aerobic" },
    ],
  },
  {
    n: "04",
    title: "The drain field finishes the job",
    body: "Treated water spreads through gravel trenches and filters back into the soil. A soggy, smelly yard means it needs attention.",
    services: [{ label: "Drain Fields", href: "#service-drainfield" }],
  },
];

// Phone camera: viewBox per step (x y w h) so each part fills the small screen
const MOBILE_CAM = [
  "703 171 404 361",
  "892 240 310 344",
  "1124 197 224 404",
  "1253 257 344 310",
];
const STATIC_VIEW = "668 145 929 440";
const MOBILE_END = "686 162 912 447";
// Wide screens get the side-by-side layout (copy left, full cut-away right); keep in sync with globals.css
const WIDE = "(min-width: 1180px) and (min-aspect-ratio: 13/10)";

function Arrow() {
  // Two arrows: one slides out, the next slides in (see .cta-arrow in globals.css)
  return (
    <span className="cta-arrow" aria-hidden>
      <svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
      <svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
    </span>
  );
}

export default function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  useMagnetic(root);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: WIDE,
          fine: "(pointer: fine)",
        },
        (ctx) => {
          const { motion, desktop, fine } = ctx.conditions as { motion: boolean; desktop: boolean; fine: boolean };
          if (!motion) return;

          const el = root.current!;
          el.dataset.motion = "on";
          const svg = el.querySelector<SVGSVGElement>(".cine-under svg")!;
          svg.setAttribute("viewBox", desktop ? "0 0 1600 900" : MOBILE_CAM[0]);
          svg.setAttribute("preserveAspectRatio", desktop ? "xMaxYMid slice" : "xMidYMid meet");
          ScrollTrigger.refresh();

          /* ---------- Entrance ---------- */
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .fromTo(".cine-photo-in", { scale: 1.16, filter: "brightness(0.35) saturate(0.7)" }, { scale: 1, filter: "brightness(1) saturate(1)", duration: 2.8, ease: "power2.out" }, 0)
            .from(".cine-eyebrow", { y: 14, autoAlpha: 0, duration: 0.8 }, 0.55)
            .from(".cine-line > span", { yPercent: 112, rotate: 2, duration: 1.15, stagger: 0.12, ease: "expo.out" }, 0.75)
            .fromTo(".cine-fill", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power2.inOut" }, 1.45)
            .from(".cine-sub", { y: 20, autoAlpha: 0, duration: 0.9 }, 1.25)
            .from(".cine-cta > *", { y: 22, autoAlpha: 0, duration: 0.8, stagger: 0.09 }, 1.45)
            .from(".cine-trust", { autoAlpha: 0, duration: 1 }, 1.8)
            .from(".cine-meta > *", { y: 12, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 1.9)
            .from(".cine-scroll", { autoAlpha: 0, y: 10, duration: 0.8 }, 2.1);

          // Golden light breathing
          gsap.to(".cine-sun", { opacity: 0.65, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" });

          /* ---------- Pointer parallax (desktop pointers only) ---------- */
          let onMove: ((e: PointerEvent) => void) | undefined;
          if (fine) {
            const layers = [
              { sel: ".cine-photo-wrap", x: -16, y: -10 },
              { sel: ".cine-sun", x: 30, y: 18 },
              { sel: ".cine-copy", x: 8, y: 5 },
            ].map((l) => ({
              ...l,
              qx: gsap.quickTo(l.sel, "x", { duration: 1.2, ease: "power3.out" }),
              qy: gsap.quickTo(l.sel, "y", { duration: 1.2, ease: "power3.out" }),
            }));
            onMove = contextSafe!((e: PointerEvent) => {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              layers.forEach((l) => {
                l.qx(nx * l.x * 2);
                l.qy(ny * l.y * 2);
              });
            }) as (e: PointerEvent) => void;
            el.addEventListener("pointermove", onMove);
          }

          /* ---------- Scroll story ---------- */
          const lid = window.matchMedia("(min-width: 1024px)").matches ? "44% 88%" : "40% 86%";
          gsap.set(".cine-under", { clipPath: `circle(0% at ${lid})` });
          gsap.set(".cw-draw", { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.set(".cw-flow", { opacity: 0 });
          gsap.set(".cw-fill", { scaleY: 0, transformOrigin: "50% 100%" });
          gsap.set(".cw-riser", { scaleY: 0, transformOrigin: "50% 0%" });
          gsap.set([".cw-p1", ".cw-p2", ".cw-p3", ".cw-p4", ".cw-label", ".cw-gravel", ".cw-trench"], { autoAlpha: 0 });
          gsap.set(".cw-step", { autoAlpha: 0, y: 30 });
          gsap.set(".cw-end", { autoAlpha: 0, y: 30 });
          gsap.set(".cw-rail-fill", { scaleX: 0, transformOrigin: "0 50%" });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: ".cine-pin",
              pin: true,
              start: "top top",
              end: () => "+=" + window.innerHeight * (desktop ? 5.2 : 4.6),
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => el.style.setProperty("--cine-p", self.progress.toFixed(3)),
            },
          });

          // Dive: push in on the tank lid, copy lifts away, soil rises
          tl.to(".cine-photo-dive", { scale: desktop ? 2.4 : 2.1, transformOrigin: lid, ease: "power2.in", duration: 2 }, 0)
            .to(".cine-copy", { y: -90, autoAlpha: 0, duration: 1, ease: "power2.in" }, 0)
            .to([".cine-scroll", ".cine-meta"], { autoAlpha: 0, duration: 0.5 }, 0)
            .to(".cine-dive", { opacity: 1, duration: 1.2, ease: "power1.in" }, 0.8)
            // The lid opens into the cut-away
            .to(".cine-under", { clipPath: `circle(150% at ${lid})`, duration: 1.8, ease: "power2.inOut" }, 1.3)
            .from(".cine-under svg", { scale: 1.25, transformOrigin: lid, duration: 2.2, ease: "power2.out" }, 1.3)
            .from(".cw-intro > *", { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.8 }, 2.3)
            .to(".cw-rail", { autoAlpha: 1, duration: 0.5 }, 2.6);

          const step = (i: number, at: number) => {
            const p = `.cw-p${i + 1}`;
            tl.to(p, { autoAlpha: 1, duration: 0.4 }, at)
              .to(`${p} .cw-draw`, { strokeDashoffset: 0, duration: 1.1, stagger: 0.04 }, at + 0.1)
              .to(`${p} .cw-label`, { autoAlpha: 1, duration: 0.5 }, at + 0.7)
              .to(`${p} .cw-flow`, { opacity: 1, duration: 0.4 }, at + 1.1)
              .to(".cw-rail-fill", { scaleX: (i + 1) / STEPS.length, duration: 1, ease: "none" }, at)
              .to(`.cw-dot-${i}`, { backgroundColor: "#ffb25b", scale: 1.25, duration: 0.3 }, at)
              .to(`.cw-step-${i}`, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, at + 0.5);
            if (i === 0) tl.to(".cw-intro", { autoAlpha: 0, y: -30, duration: 0.5 }, at);
            if (i > 0) {
              tl.to(`.cw-step-${i - 1}`, { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" }, at)
                .to(`.cw-p${i}`, { opacity: 0.45, duration: 0.6 }, at);
            }
            if (!desktop) tl.to(svg, { attr: { viewBox: MOBILE_CAM[i] }, duration: 1.2 }, at - 0.2);
          };

          step(0, 3.4);
          step(1, 5.2);
          tl.to(".cw-p2 .cw-riser", { scaleY: 1, duration: 0.8, stagger: 0.1 }, 5.3)
            .to(".cw-p2 .cw-fill", { scaleY: 1, duration: 1.2, ease: "power2.out" }, 5.6);
          step(2, 7.0);
          tl.to(".cw-p3 .cw-fill", { scaleY: 1, duration: 1, ease: "power2.out" }, 7.3);
          step(3, 8.8);
          tl.to(".cw-trench", { autoAlpha: 1, duration: 0.5 }, 8.8).to(".cw-gravel", { autoAlpha: 1, duration: 0.8 }, 9.0);

          // Wrap-up: whole system lit, one call to get things moving
          tl.to(".cw-step-3", { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" }, 10.6)
            .to([".cw-p1", ".cw-p2", ".cw-p3"], { opacity: 1, duration: 0.6 }, 10.6)
            .to(svg, { attr: { viewBox: desktop ? "0 0 1600 900" : MOBILE_END }, duration: 1.2 }, 10.4)
            .to(".cw-end", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, 11.1)
            .to({}, { duration: 1.2 });

          return () => {
            delete el.dataset.motion;
            if (onMove) el.removeEventListener("pointermove", onMove);
            svg.setAttribute("viewBox", STATIC_VIEW);
            svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
          };
        }
      );
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="cine relative bg-[#0b1310] text-paper" aria-label="CS Septic & Services">
      <div className="cine-pin relative">
        {/* ================= HERO ================= */}
        <div className="cine-hero relative isolate flex h-[100svh] min-h-[620px] w-full overflow-hidden">
          {/* Photo, 3 wrappers: pointer parallax / entrance / scroll dive */}
          <div className="cine-photo-wrap absolute -inset-6 -z-30">
            <div className="cine-photo-in h-full w-full">
              <div className="cine-photo-dive h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/photos/hero-truck.webp"
                  srcSet="/photos/hero-truck-sm.webp 960w, /photos/hero-truck.webp 1536w"
                  sizes="100vw"
                  alt="CS technician pumping a residential septic tank, with the service truck parked in the driveway"
                  className="h-full w-full object-cover object-[60%_center] lg:object-center"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* Golden-hour light, grade and legibility */}
          <div className="cine-sun pointer-events-none absolute -inset-10 -z-20" aria-hidden />
          <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(8,14,11,0.55)_0%,rgba(8,14,11,0)_22%)]" aria-hidden />
          <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(0deg,rgba(8,14,11,0.96)_0%,rgba(8,14,11,0.72)_34%,rgba(8,14,11,0.15)_70%)] lg:bg-[linear-gradient(90deg,rgba(8,14,11,0.92)_0%,rgba(8,14,11,0.7)_34%,rgba(8,14,11,0.12)_66%,rgba(8,14,11,0)_100%)]" aria-hidden />
          <div className="cine-vignette pointer-events-none absolute inset-0 -z-20" aria-hidden />
          <div className="cine-grain pointer-events-none absolute inset-0 -z-10" aria-hidden />
          <div className="cine-dive pointer-events-none absolute inset-0 z-10 bg-[#140f0b] opacity-0" aria-hidden />

          {/* Copy */}
          <div className="cine-copy mx-auto flex w-full max-w-[88rem] flex-col justify-end px-5 pb-28 pt-28 sm:px-8 sm:pb-32 lg:justify-center lg:px-14 lg:pb-24 lg:pt-32">
            <div className="max-w-[46rem] lg:-mt-6">
              <p className="cine-eyebrow mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-paper/80 sm:text-xs">
                <span className="h-px w-8 bg-flow" />
                South Carolina Septic Contractor
              </p>

              <h1 className="cine-title font-display font-extrabold uppercase leading-[0.86] tracking-[-0.01em] text-paper">
                <span className="cine-line block overflow-hidden pb-[0.06em]">
                  <span className="block">Septic trouble?</span>
                </span>
                <span className="cine-line block overflow-hidden pb-[0.08em] pr-[0.12em]">
                  <span className="relative block italic">
                    <span className="cine-outline">We&apos;re on it.</span>
                    <span className="cine-fill absolute inset-0" aria-hidden>
                      We&apos;re on it.
                    </span>
                  </span>
                </span>
              </h1>

              <p className="cine-sub mt-6 max-w-[34rem] text-[17px] leading-relaxed text-paper/80 sm:text-lg">
                From septic repairs to complete system installations, we keep your property running smoothly. Professional
                service, reliable solutions, and one call to get things moving.
              </p>

              <div className="cine-cta mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="#estimate"
                  onClick={(e) => {
                    e.preventDefault();
                    requestEstimate("");
                  }}
                  data-magnetic
                  data-cursor="cta"
                  className="cta-btn group inline-flex items-center justify-center gap-3 rounded-full bg-hi px-7 py-4 text-[15px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_20px_50px_-18px_rgba(217,105,43,0.9)] transition-colors hover:bg-hi-2"
                >
                  <span data-magnetic-label className="inline-flex items-center gap-3">
                    Get a free estimate <Arrow />
                  </span>
                </a>
                <a
                  href="#services"
                  data-magnetic
                  data-cursor="cta"
                  className="cta-btn group inline-flex items-center justify-center gap-3 rounded-full border border-paper/25 bg-paper/[0.06] px-7 py-4 text-[15px] font-bold uppercase tracking-[0.12em] text-paper backdrop-blur-md transition-colors hover:border-paper/50 hover:bg-paper/[0.12]"
                >
                  <span data-magnetic-label className="inline-flex items-center gap-3">
                    Explore our services <Arrow />
                  </span>
                </a>
              </div>

              <a href={PHONE_HREF} className="cine-cta mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-paper/85 underline-offset-4 hover:text-paper hover:underline">
                <PhoneIcon className="h-4 w-4 text-flow" /> Or call {PHONE_DISPLAY}
              </a>

              <p className="cine-trust mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-paper/15 pt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-paper/70 sm:text-xs">
                <ShieldIcon className="h-4 w-4 text-flow" />
                <span>Licensed &amp; Insured</span>
                <span className="text-flow" aria-hidden>·</span>
                <span>Locally Owned</span>
                <span className="text-flow" aria-hidden>·</span>
                <span>Fast Response</span>
              </p>
            </div>
          </div>

          {/* Bottom bar: scroll cue + where we work */}
          <div className="cine-meta pointer-events-none absolute inset-x-0 bottom-0 z-[5] mx-auto flex max-w-[88rem] items-end justify-between px-5 pb-6 sm:px-8 lg:px-14 lg:pb-8">
            <div className="cine-scroll pointer-events-auto flex items-center gap-4">
              <span className="relative block h-12 w-px overflow-hidden bg-paper/20">
                <span className="cine-scroll-dot absolute left-0 top-0 block h-4 w-px bg-flow" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-paper/70">
                Scroll · see what&apos;s underground
              </span>
            </div>
            <p className="hidden text-right text-[11px] font-semibold uppercase tracking-[0.3em] text-paper/60 md:block">
              Serving homeowners
              <br />
              across South Carolina
            </p>
          </div>

          <div className="cine-veil pointer-events-none absolute inset-0 z-20 bg-[#050806]" aria-hidden />
        </div>

        {/* ================= UNDERGROUND ================= */}
        <div className="cine-under relative overflow-hidden bg-[#140f0b]">
          <div className="cw-svgwrap">
            <CutawaySvg className="block h-full w-full" />
          </div>
          <div className="cw-shade pointer-events-none" aria-hidden />

          <div className="cw-panel mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-14">
            <div className="cw-stack relative">
              <div className="cw-intro">
                <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-flow sm:text-xs">
                  <span className="h-px w-8 bg-flow" /> Below the surface
                </p>
                <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-extrabold uppercase leading-[0.9] text-paper">
                  Good service starts below the surface.
                </h2>
                <p className="mt-4 max-w-md text-[16px] leading-relaxed text-paper/75">
                  Your septic system works out of sight. Here&apos;s what&apos;s under the lawn, and how we look after every part of it.
                </p>
              </div>

              {STEPS.map((s, i) => (
                <article key={s.n} className={`cw-step cw-step-${i}`}>
                  <p className="font-display text-sm font-bold tracking-[0.3em] text-flow">
                    {s.n} <span className="text-paper/40">/ 04</span>
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.6rem)] font-extrabold uppercase leading-[0.92] text-paper">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[16px] leading-relaxed text-paper/75">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services that help">
                    {s.services.map((sv) => (
                      <li key={sv.label}>
                        <a
                          href={sv.href}
                          data-flash="true"
                          data-cursor="cta"
                          className="group inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/[0.06] px-4 py-2 text-[13px] font-semibold text-paper backdrop-blur transition-colors hover:border-flow/60 hover:bg-flow/10"
                        >
                          {sv.label}
                          <span className="text-flow transition-transform group-hover:translate-x-0.5" aria-hidden>
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="cw-end">
                <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-flow sm:text-xs">
                  <span className="h-px w-8 bg-flow" /> One team, every part
                </p>
                <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-extrabold uppercase leading-[0.9] text-paper">
                  One call gets things moving.
                </h2>
                <p className="mt-4 max-w-md text-[16px] leading-relaxed text-paper/75">
                  Repairs, new systems and the upkeep in between, for homeowners across South Carolina.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#estimate"
                    onClick={(e) => {
                      e.preventDefault();
                      requestEstimate("");
                    }}
                    data-magnetic
                    data-cursor="cta"
                    className="cta-btn group inline-flex items-center justify-center gap-3 rounded-full bg-hi px-7 py-4 text-[15px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-hi-2"
                  >
                    <span data-magnetic-label className="inline-flex items-center gap-3">
                      Get a free estimate <Arrow />
                    </span>
                  </a>
                  <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 px-2 py-3 text-[15px] font-semibold text-paper hover:text-flow">
                    <PhoneIcon className="h-4 w-4 text-flow" /> {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Progress rail */}
          <div className="cw-rail pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[88rem] px-5 pb-6 sm:px-8 lg:px-14 lg:pb-8" aria-hidden>
            <div className="flex items-center gap-4">
              <div className="relative h-px flex-1 bg-paper/15">
                <div className="cw-rail-fill absolute inset-0 bg-flow" />
              </div>
              <div className="flex gap-2">
                {STEPS.map((s, i) => (
                  <span key={s.n} className={`cw-dot-${i} block h-1.5 w-1.5 rounded-full bg-paper/30`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CineCursor scope={root} />
    </section>
  );
}
