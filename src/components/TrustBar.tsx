"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BoltIcon, HomeIcon, PinIcon, ShieldIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const POINTS = [
  { Icon: ShieldIcon, title: "Licensed & Insured", body: "Properly licensed and covered on every job." },
  { Icon: PinIcon, title: "Local South Carolina Service", body: "Based here and working with SC homeowners." },
  { Icon: BoltIcon, title: "Fast Response", body: "Call and talk to a real person about your problem." },
  { Icon: HomeIcon, title: "Residential Septic Solutions", body: "Repairs, installs and upkeep for your home's system." },
];

export default function TrustBar() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".trust-item", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 92%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-label="Why homeowners trust us" className="bg-cream px-2.5 pb-6 sm:px-4">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden rounded-[22px] bg-ink/10 sm:grid-cols-2 sm:rounded-[28px] lg:grid-cols-4">
        {POINTS.map(({ Icon, title, body }) => (
          <li key={title} className="trust-item flex items-start gap-4 bg-paper px-6 py-6 lg:px-7 lg:py-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage text-forest">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[17px] font-semibold leading-snug text-ink">{title}</span>
              <span className="mt-1 block text-[15px] leading-snug text-muted">{body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
