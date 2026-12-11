"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SERVICES, type ServiceKey } from "@/lib/site";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { ArrowIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Jump to the estimate form with this service preselected. */
export function requestEstimate(service: ServiceKey | "") {
  window.dispatchEvent(new CustomEvent("cs:estimate", { detail: service }));
  smoothScrollTo("#estimate");
}

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".svc-head > *", {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".svc-head", start: "top 85%" },
        });
        gsap.utils.toArray<HTMLElement>(".svc-card").forEach((card, i) => {
          gsap.from(card, {
            y: 50,
            autoAlpha: 0,
            duration: 0.9,
            delay: (i % 3) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 92%" },
          });
          // Image settles in from a slight zoom: a gentle "camera" move
          gsap.from(card.querySelector("img"), {
            scale: 1.15,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 92%" },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="services" ref={root} className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="svc-head mb-12 grid gap-6 md:mb-16 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="eyebrow mb-4">What we do</p>
            <h2 className="display text-[clamp(2.8rem,6vw,5.2rem)] text-forest">Septic services, done right.</h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted md:justify-self-end">
            Whether you need a quick repair or a complete septic system, we provide practical solutions to keep your
            property running as it should.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article key={s.key} id={`service-${s.key}`} className="svc-card group scroll-mt-28 rounded-[22px]">
              <button
                type="button"
                onClick={() => requestEstimate(s.key)}
                className="block w-full text-left"
                aria-label={`${s.title}: request an estimate`}
              >
                <div className="relative overflow-hidden rounded-[22px] bg-cream-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.alt}
                    width={1000}
                    height={750}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-forest backdrop-blur">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 px-1 pt-5">
                  <div>
                    <h3 className="font-display text-[1.9rem] font-bold uppercase italic leading-none text-forest">{s.title}</h3>
                    <p className="mt-2.5 text-[16px] leading-relaxed text-muted">{s.blurb}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-hi-2">
                      Learn more
                      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
