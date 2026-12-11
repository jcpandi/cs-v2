"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Sticky bottom bar on phones: tap to call or jump to the estimate form. Slides in after the hero. */
export default function MobileCallBar() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(ref.current, { yPercent: 120 });
    ScrollTrigger.create({
      start: () => window.innerHeight * 0.6,
      end: 1e9,
      onToggle: (self) => gsap.to(ref.current, { yPercent: self.isActive ? 0 : 120, duration: 0.45, ease: "power3.out" }),
    });
  });

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-paper/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-20px_rgba(20,34,28,0.5)] backdrop-blur-md lg:hidden"
    >
      <div className="flex gap-2">
        <a
          href={PHONE_HREF}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-hi py-3.5 text-lg font-semibold text-white"
        >
          <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
        </a>
        <a
          href="#estimate"
          className="flex items-center justify-center rounded-xl bg-forest px-4 text-[15px] font-semibold text-white"
        >
          Estimate
        </a>
      </div>
    </div>
  );
}
