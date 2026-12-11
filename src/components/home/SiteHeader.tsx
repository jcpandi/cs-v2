"use client";

import { useEffect, useState } from "react";
import { HOME_NAV, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "../Icons";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="hdr" data-scrolled={scrolled ? "true" : undefined}>
      <div className="container hdr__bar">
        <a href="#top" className="hdr__logo" aria-label="CS Septic & Services, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-cs-green.webp" alt="CS Septic & Services" width={720} height={370} />
        </a>

        <nav className="hdr__nav" aria-label="Main">
          {HOME_NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hdr__actions">
          <a href={PHONE_HREF} className="hdr__phone" aria-label={`Call ${PHONE_DISPLAY}`} data-cta="header">
            <PhoneIcon className="hdr__phone-icon" />
            <span className="hdr__phone-num">{PHONE_DISPLAY}</span>
          </a>
          <a href="#estimate" className="btn btn--primary btn--sm hdr__cta" data-cta="header" data-cta-type="estimate">
            Free estimate
          </a>
          <button
            type="button"
            className="hdr__menu"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span data-open={open ? "true" : undefined} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="hdr__drawer" aria-label="Mobile">
          {HOME_NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#estimate" className="btn btn--primary" data-cta="menu" data-cta-type="estimate" onClick={() => setOpen(false)}>
            Get a free estimate
          </a>
          <a href={PHONE_HREF} className="btn btn--ghost-dark" data-cta="menu">
            <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}
