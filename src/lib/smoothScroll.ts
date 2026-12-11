import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

/** Height of the fixed header, so sections don't land underneath it. */
function headerOffset() {
  return (document.querySelector("header > div")?.getBoundingClientRect().height ?? 72) + 16;
}

/**
 * Eased, cinematic scroll to an element (or "top"). Duration scales with distance.
 * Reduced-motion users get an instant jump.
 */
export function smoothScrollTo(target: string | Element, opts: { flash?: boolean } = {}) {
  const el = target === "top" ? null : typeof target === "string" ? document.querySelector(target) : target;
  if (target !== "top" && !el) return;

  // Full-screen sections (like the pinned "How it works") can opt out of the header offset
  const custom = (el as HTMLElement | null)?.dataset.scrollOffset;
  const offset = el ? (custom !== undefined ? Number(custom) : headerOffset()) : 0;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const destY = el ? el.getBoundingClientRect().top + window.scrollY - offset : 0;
  const distance = Math.abs(destY - window.scrollY);
  const duration = reduce ? 0 : gsap.utils.clamp(0.7, 1.8, distance / 2200 + 0.5);

  gsap.to(window, {
    scrollTo: { y: el ?? 0, offsetY: offset, autoKill: true },
    duration,
    ease: "power3.inOut",
    overwrite: true,
    onComplete: () => {
      if (el && opts.flash) {
        el.classList.remove("flash");
        void (el as HTMLElement).offsetWidth; // restart the CSS animation
        el.classList.add("flash");
      }
    },
  });

  // Keep the address bar in sync without the browser's own jump
  const hash = el?.id ? `#${el.id}` : " ";
  history.replaceState(null, "", hash === " " ? window.location.pathname : hash);
}
