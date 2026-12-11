"use client";

import { useEffect } from "react";
import { smoothScrollTo } from "@/lib/smoothScroll";

/** Intercepts in-page "#..." links (nav, footer, CTAs) and smooth-scrolls to them with GSAP. */
export default function SmoothAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href")!;
      e.preventDefault();
      if (href === "#top") return smoothScrollTo("top");
      if (href === "#") return; // placeholder links go nowhere
      smoothScrollTo(href, { flash: a.dataset.flash === "true" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
