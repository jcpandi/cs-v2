"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { NAV, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);


export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      // Over the dark cinematic hero the bar is transparent, then dark glass once you scroll.
      ScrollTrigger.create({
        start: 24,
        end: 1e9,
        toggleClass: { targets: ref.current, className: "is-scrolled" },
      });
      // Past the hero + underground story, switch to the light bar used by the rest of the page.
      ScrollTrigger.create({
        trigger: document.getElementById("top"),
        start: "bottom top+=80",
        end: 1e9,
        refreshPriority: -1, // measure after the hero's pin spacer exists
        toggleClass: { targets: ref.current, className: "is-light" },
      });
    },
    { scope: ref }
  );

  return (
    <header
      ref={ref}
      className="site-header group/header fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,box-shadow,border-color] duration-500 [&.is-scrolled:not(.is-light)]:border-paper/10 [&.is-scrolled:not(.is-light)]:bg-[#0b1310]/55 [&.is-scrolled]:backdrop-blur-xl [&.is-light]:border-transparent [&.is-light]:bg-paper/95 [&.is-light]:shadow-[0_8px_30px_-18px_rgba(20,34,28,0.35)]"
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-14 lg:py-4">
        <a href="#top" className="shrink-0" aria-label="CS Septic & Services, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-cs-white.png" alt="CS Septic & Services" width={720} height={370} className="h-11 w-auto sm:h-12 group-[.is-light]/header:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-cs-green.png" alt="" aria-hidden width={720} height={370} className="hidden h-11 w-auto sm:h-12 group-[.is-light]/header:block" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="group relative text-[13px] font-semibold uppercase tracking-[0.16em] text-paper/80 transition-colors hover:text-paper group-[.is-light]/header:text-ink/80 group-[.is-light]/header:hover:text-ink">
              {n.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-flow transition-all duration-300 group-hover:w-full group-[.is-light]/header:bg-hi" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="flex items-center gap-2 text-[15px] font-semibold text-paper transition-colors hover:text-flow group-[.is-light]/header:text-ink group-[.is-light]/header:hover:text-hi-2"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 text-paper group-[.is-light]/header:border-transparent group-[.is-light]/header:bg-sage group-[.is-light]/header:text-forest">
              <PhoneIcon className="h-4 w-4" />
            </span>
            <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
          </a>
          <a
            href="#estimate"
            className="hidden items-center gap-2 rounded-full bg-hi px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-hi-2 sm:flex"
          >
            Free Estimate
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 text-paper lg:hidden group-[.is-light]/header:text-ink group-[.is-light]/header:border-ink/15 group-[.is-light]/header:bg-paper"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-current transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-ink/10 bg-paper px-6 pb-6 pt-2 shadow-xl lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/5 py-3.5 font-display text-2xl font-bold uppercase italic tracking-wide text-ink"
            >
              {n.label}
            </a>
          ))}
          <a href="#estimate" onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-hi py-4 text-lg font-semibold text-white">
            Get a Free Estimate
          </a>
          <a href={PHONE_HREF} className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-forest py-4 text-lg font-semibold text-white">
            <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}
