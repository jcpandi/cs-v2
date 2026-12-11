"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { ArrowIcon, PhoneIcon } from "./Icons";
import { requestEstimate } from "./Services";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Symptom = {
  label: string;
  hint: string;
  services: ServiceKey[];
  next: string;
  callFirst: boolean;
};

const SYMPTOMS: Symptom[] = [
  {
    label: "Slow or gurgling drains",
    hint: "Water takes a while to go down, or pipes gurgle after a flush.",
    services: ["repair", "risers"],
    next: "This can come from a few places in the line or the tank. Tell us what you're noticing and we'll take a look.",
    callFirst: false,
  },
  {
    label: "Sewage odors",
    hint: "A smell inside the house or around the yard and tank.",
    services: ["repair", "risers"],
    next: "Odors are worth checking soon. Give us a call and we'll help you work out the next step.",
    callFirst: true,
  },
  {
    label: "Backed-up system",
    hint: "Water or waste coming back up into tubs, sinks or toilets.",
    services: ["repair", "pumps"],
    next: "A backup needs attention quickly. Call us so we can talk it through and get someone out.",
    callFirst: true,
  },
  {
    label: "Soggy or wet yard",
    hint: "Standing water or spongy ground near the tank or drain field.",
    services: ["drainfield", "repair"],
    next: "Wet ground near the system can have several causes. Request an estimate and we'll come take a look.",
    callFirst: false,
  },
  {
    label: "Pump alarm going off",
    hint: "A buzzer or light on your pump or aerobic system control panel.",
    services: ["pumps", "aerobic"],
    next: "An alarm means the system wants attention. Call us and we'll help you figure out what to do next.",
    callFirst: true,
  },
];

export default function Problems() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(0);
  const sym = SYMPTOMS[picked];
  const related = sym.services.map((k) => SERVICES.find((s) => s.key === k)!);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pb-head > *", {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pb-head", start: "top 82%" },
        });
        gsap.from(".pb-opt", {
          x: -24,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pb-list", start: "top 85%" },
        });
        gsap.from(".pb-panel", {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pb-list", start: "top 85%" },
        });
      });
    },
    { scope: root }
  );

  // Small fade on the answer panel whenever the choice changes
  useGSAP(
    () => {
      if (!panel.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(panel.current.children, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.4, ease: "power2.out", immediateRender: false });
    },
    { dependencies: [picked], scope: root }
  );

  return (
    <section id="problems" ref={root} className="scroll-mt-20 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="pb-head max-w-2xl">
          <p className="eyebrow mb-4">Common warning signs</p>
          <h2 className="display text-[clamp(2.6rem,5.4vw,4.6rem)] text-forest">Something not working right?</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Pick what you&apos;re noticing to see the services that usually come into play and the best way to reach us.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div role="radiogroup" aria-label="What are you noticing?" className="pb-list flex flex-col gap-2.5">
            {SYMPTOMS.map((s, i) => {
              const on = picked === i;
              return (
                <button
                  key={s.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-controls="pb-answer"
                  onClick={() => setPicked(i)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    const n = (i + (e.key === "ArrowDown" ? 1 : SYMPTOMS.length - 1)) % SYMPTOMS.length;
                    setPicked(n);
                    (e.currentTarget.parentElement!.children[n] as HTMLElement).focus();
                  }}
                  tabIndex={on ? 0 : -1}
                  className={`pb-opt group flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${
                    on ? "border-forest bg-forest text-white" : "border-ink/10 bg-paper text-ink hover:border-forest/40"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                      on ? "border-flow" : "border-ink/25 group-hover:border-forest/60"
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full transition-colors ${on ? "bg-flow" : "bg-transparent"}`} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-tight">{s.label}</span>
                    <span className={`mt-0.5 block text-[15px] leading-snug ${on ? "text-white/70" : "text-muted"}`}>{s.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pb-panel rounded-[28px] bg-paper p-6 shadow-[0_30px_80px_-50px_rgba(20,34,28,0.5)] ring-1 ring-ink/5 sm:p-9">
            <div ref={panel} id="pb-answer" aria-live="polite">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hi-2">You picked</p>
              <h3 className="display mt-2 text-4xl text-forest sm:text-5xl">{sym.label}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{sym.next}</p>

              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Services that often help</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((s) => (
                  <li key={s.key}>
                    <a
                      href={`#service-${s.key}`}
                      data-flash="true"
                      className="inline-flex rounded-full bg-sage px-4 py-2 text-[15px] font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>

              <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${sym.callFirst ? "" : "sm:flex-row-reverse sm:justify-end"}`}>
                <a
                  href={PHONE_HREF}
                  className={`inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-lg font-semibold transition-colors ${
                    sym.callFirst ? "bg-hi text-white hover:bg-hi-2" : "border border-forest/20 text-forest hover:border-forest"
                  }`}
                >
                  <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
                </a>
                <button
                  type="button"
                  onClick={() => requestEstimate(sym.services[0])}
                  className={`group inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-lg font-semibold transition-colors ${
                    sym.callFirst ? "border border-forest/20 text-forest hover:border-forest" : "bg-forest text-white hover:bg-forest-3"
                  }`}
                >
                  Request an Estimate
                  <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              <p className="mt-7 border-t border-ink/10 pt-5 text-sm leading-relaxed text-muted">
                This is general guidance, not a diagnosis. Every system is different, and we&apos;ll only know what&apos;s
                going on once we&apos;ve taken a look. If sewage is backing up into your home, avoid using water and call
                us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
