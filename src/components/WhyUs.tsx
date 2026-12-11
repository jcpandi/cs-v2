"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { ChatIcon, LayersIcon, PhoneIcon, PinIcon, WrenchIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REASONS = [
  {
    Icon: ChatIcon,
    title: "Clear communication",
    body: "We explain what we find and what your options are, in plain language, before any work starts.",
  },
  {
    Icon: WrenchIcon,
    title: "Practical septic solutions",
    body: "The right fix for your system and your property, not the biggest job we can sell.",
  },
  {
    Icon: PinIcon,
    title: "Local service",
    body: "We work with South Carolina homeowners and know the soils and systems common here.",
  },
  {
    Icon: LayersIcon,
    title: "Repairs, installs and upkeep",
    body: "One team for a quick repair, a brand-new system or the maintenance in between.",
  },
];

export default function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".why-photo-main", {
          clipPath: "inset(12% 12% 12% 12% round 28px)",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: ".why-photos", start: "top 80%" },
        });
        gsap.from(".why-photo-main img", {
          scale: 1.2,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: ".why-photos", start: "top 80%" },
        });
        gsap.from(".why-photo-inset", {
          y: 60,
          autoAlpha: 0,
          duration: 1.1,
          delay: 0.35,
          ease: "power3.out",
          scrollTrigger: { trigger: ".why-photos", start: "top 80%" },
        });
        gsap.from(".why-copy > *", {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".why-copy", start: "top 82%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="why" ref={root} className="scroll-mt-20 bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="why-photos relative pb-16 sm:pb-20 lg:pb-0">
          <div className="why-photo-main overflow-hidden rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/why-install.webp"
              alt="Crew setting a new concrete septic tank into a gravel-lined pit with an excavator in a home's backyard"
              width={1408}
              height={768}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[49%_center] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
          </div>
          <div className="why-photo-inset absolute -bottom-2 right-4 w-[52%] overflow-hidden rounded-[22px] border-[6px] border-paper shadow-[0_30px_60px_-30px_rgba(20,34,28,0.6)] sm:right-8 lg:-bottom-10 lg:-right-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/why-lid.webp"
              alt="Technician in a hard hat kneeling on the lawn to open a septic tank lid"
              width={900}
              height={678}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="why-copy">
          <p className="eyebrow mb-4">Why CS Septic &amp; Services</p>
          <h2 className="display text-[clamp(2.6rem,5.4vw,4.6rem)] text-forest">
            Good service starts <span className="text-hi">below the surface.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Your septic system works out of sight, so you need a team you can trust to look after it. Here&apos;s what
            you can expect when you call us.
          </p>

          <ul className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {REASONS.map(({ Icon, title, body }) => (
              <li key={title}>
                <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-sage text-forest">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ul>

          <a
            href={PHONE_HREF}
            className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-forest px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-forest-3"
          >
            <PhoneIcon className="h-5 w-5" /> Talk to us: {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
