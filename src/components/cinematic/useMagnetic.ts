"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/**
 * Magnetic pull on every [data-magnetic] element inside `scope` (desktop pointers only,
 * skipped for reduced motion). The optional [data-magnetic-label] child moves a little further
 * for a layered feel.
 */
export function useMagnetic(scope: RefObject<HTMLElement | null>, strength = 0.32) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;

    const cleanups: (() => void)[] = [];
    root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const label = el.querySelector<HTMLElement>("[data-magnetic-label]");
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const lx = label && gsap.quickTo(label, "x", { duration: 0.6, ease: "power3.out" });
      const ly = label && gsap.quickTo(label, "y", { duration: 0.6, ease: "power3.out" });

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * strength);
        yTo(dy * strength);
        lx?.(dx * strength * 0.35);
        ly?.(dy * strength * 0.35);
      };
      const leave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        if (label) gsap.to(label, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
    return () => cleanups.forEach((c) => c());
  }, [scope, strength]);
}
