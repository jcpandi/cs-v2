"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowIcon, GoogleG, PhoneIcon, StarIcon } from "./Icons";
import { PHONE_DISPLAY, PHONE_HREF, REVIEW_COUNT, REVIEW_RATING } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function GoogleBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl bg-paper py-3 pl-3 pr-5 text-ink shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] ${className}`}
      aria-label={`Rated ${REVIEW_RATING} out of 5 from ${REVIEW_COUNT} Google reviews`}
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white ring-1 ring-ink/10">
        <GoogleG className="h-6 w-6" />
      </span>
      <span className="flex flex-col">
        <span className="flex items-center gap-0.5 text-star" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} className="hero-star h-[18px] w-[18px]" />
          ))}
        </span>
        <span className="text-[15px] font-semibold">
          {REVIEW_RATING} · {REVIEW_COUNT} Google reviews
        </span>
      </span>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-frame", { clipPath: "inset(6% 4% 6% 4% round 28px)", duration: 1.3, ease: "expo.out" }, 0)
          .from(".hero-img", { scale: 1.14, duration: 2.4, ease: "power2.out" }, 0)
          .from(".hero-eyebrow", { y: 16, autoAlpha: 0, duration: 0.7 }, 0.35)
          .from(".hero-line > span", { yPercent: 110, duration: 1, stagger: 0.1, ease: "expo.out" }, 0.4)
          .from(".hero-sub", { y: 18, autoAlpha: 0, duration: 0.8 }, 0.75)
          .from(".hero-cta > *", { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.85)
          .from(".hero-google", { y: 24, autoAlpha: 0, duration: 0.8 }, 1.0)
          .from(".hero-star", { scale: 0, duration: 0.4, stagger: 0.06, ease: "back.out(3)" }, 1.2);

        // Gentle parallax on the photo as you scroll away
        gsap.to(".hero-img", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="bg-cream px-2.5 pb-3 pt-[72px] sm:px-4 lg:pt-[84px]">
      <div className="hero-frame relative isolate flex min-h-[calc(100svh-84px)] overflow-hidden rounded-[22px] sm:rounded-[28px] lg:min-h-[680px] lg:max-h-[880px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/hero-truck.webp"
          srcSet="/photos/hero-truck-sm.webp 960w, /photos/hero-truck.webp 1536w"
          sizes="100vw"
          alt="CS technician pumping a residential septic tank, with the service truck parked in the driveway"
          className="hero-img absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center]"
          fetchPriority="high"
        />
        {/* Legibility: darker on the left / bottom where the copy sits */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-2/95 via-forest-2/55 to-forest-2/10 lg:bg-gradient-to-r lg:from-forest-2/90 lg:via-forest-2/45 lg:to-transparent" />

        <div className="mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-8 pt-40 sm:px-8 sm:pb-10 lg:justify-center lg:px-12 lg:pb-16 lg:pt-16">
          <p className="hero-eyebrow mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 ring-1 ring-white/20 backdrop-blur sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-flow" /> Septic service for South Carolina homes
          </p>

          <h1 className="display max-w-3xl text-[clamp(3.1rem,8.2vw,7rem)] text-white">
            <span className="hero-line block overflow-hidden pb-1"><span className="block">Septic problems?</span></span>
            <span className="hero-line block overflow-hidden pb-1"><span className="block">We&apos;ve got it</span></span>
            <span className="hero-line block overflow-hidden pb-2"><span className="block text-flow">handled.</span></span>
          </h1>

          <p className="hero-sub mt-5 max-w-xl text-[17px] leading-relaxed text-white/85 sm:text-lg">
            From septic repairs and new system installations to drain fields and pump services, CS Septic &amp; Services
            helps South Carolina homeowners keep things running smoothly.
          </p>

          <div className="hero-cta mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={PHONE_HREF}
              className="group flex items-center justify-center gap-3 rounded-2xl bg-hi px-6 py-4 text-white shadow-[0_18px_40px_-16px_rgba(217,105,43,0.9)] transition-colors hover:bg-hi-2"
            >
              <PhoneIcon className="h-5 w-5" />
              <span className="text-lg font-semibold">Call Now</span>
              <span className="border-l border-white/30 pl-3 text-lg font-semibold tracking-wide">{PHONE_DISPLAY}</span>
            </a>
            <a
              href="#estimate"
              className="group flex items-center justify-center gap-2 rounded-2xl bg-white/95 px-6 py-4 text-lg font-semibold text-forest transition-colors hover:bg-white"
            >
              Request an Estimate
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="hero-google mt-7 lg:hidden">
            <GoogleBadge />
          </div>
        </div>

        {/* Desktop: rating card tucked into the photo's corner */}
        <div className="hero-google absolute bottom-8 right-8 hidden lg:block">
          <GoogleBadge />
        </div>
      </div>
    </section>
  );
}
