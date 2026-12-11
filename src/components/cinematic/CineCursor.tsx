"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";

/**
 * A soft follower ring + dot, only inside the cinematic section, only for mouse/trackpad users
 * who haven't asked for reduced motion. The system cursor stays visible, so nothing gets harder
 * to use: the ring just adds a little life and swells over links and buttons.
 */
export default function CineCursor({ scope }: { scope: RefObject<HTMLElement | null> }) {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scope.current;
    const r = ring.current;
    const d = dot.current;
    if (!root || !r || !d) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3.out" });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power2.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power2.out" });
    let shown = false;
    let hot = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        gsap.set([r, d], { x: e.clientX, y: e.clientY });
        gsap.to([r, d], { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      const over = !!(e.target as Element | null)?.closest?.("a, button, [data-cursor]");
      if (over !== hot) {
        hot = over;
        gsap.to(r, { scale: over ? 1.9 : 1, borderColor: over ? "rgba(255,178,91,0.9)" : "rgba(246,241,231,0.55)", duration: 0.4, ease: "power3.out" });
        gsap.to(d, { scale: over ? 0 : 1, duration: 0.25 });
      }
    };
    const leave = () => {
      shown = false;
      gsap.to([r, d], { autoAlpha: 0, duration: 0.3 });
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, [scope]);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] -ml-5 -mt-5 h-10 w-10 rounded-full border border-paper/55 opacity-0 invisible"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-flow opacity-0 invisible"
      />
    </>
  );
}
