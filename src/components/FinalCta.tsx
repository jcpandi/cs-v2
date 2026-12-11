"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { ArrowIcon, PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cta-img",
          { yPercent: -8, scale: 1.12 },
          { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
        gsap.from(".cta-copy > *", {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".cta-copy", start: "top 85%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="cta-title" className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/cta-truck.webp"
          srcSet="/photos/cta-truck-sm.webp 960w, /photos/cta-truck.webp 1376w"
          sizes="100vw"
          alt="CS Septic & Services technician standing beside a septic pump truck outside a home"
          width={1376}
          height={768}
          loading="lazy"
          className="cta-img absolute inset-0 h-full w-full object-cover object-[72%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-forest-2/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-forest-2/95 lg:via-forest-2/70 lg:to-forest/10" />

        <div className="cta-copy relative mx-auto max-w-7xl px-6 py-20 sm:px-10 md:py-28">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-flow">South Carolina septic service</p>
          <h2 id="cta-title" className="display max-w-3xl text-[clamp(3rem,7vw,6rem)] text-white">
            Need septic service? <span className="text-flow">Let&apos;s talk.</span>
          </h2>
          <a
            href={PHONE_HREF}
            className="mt-7 inline-block font-display text-4xl font-bold italic text-white underline decoration-white/30 decoration-2 underline-offset-8 transition-colors hover:decoration-flow sm:text-5xl"
          >
            {PHONE_DISPLAY}
          </a>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-hi px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-hi-2"
            >
              <PhoneIcon className="h-5 w-5" /> Call Now
            </a>
            <a
              href="#estimate"
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-lg font-semibold text-forest transition-colors hover:bg-cream"
            >
              Request an Estimate
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
