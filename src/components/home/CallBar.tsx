"use client";

import { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "../Icons";

/**
 * Sticky bottom bar on phones and tablets: call first, estimate second. It appears once the hero's
 * own buttons have scrolled away and steps aside while the estimate form is on screen, so it never
 * sits over the form or its submit button.
 */
export default function CallBar() {
  const [past, setPast] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });

    const form = document.getElementById("estimate");
    const io = form ? new IntersectionObserver(([e]) => setAtForm(e.isIntersecting), { rootMargin: "0px 0px -15% 0px" }) : null;
    if (form && io) io.observe(form);

    return () => {
      window.removeEventListener("scroll", on);
      io?.disconnect();
    };
  }, []);

  const show = past && !atForm;

  return (
    <div className="callbar" data-show={show ? "true" : undefined} data-cta-zone="callbar" aria-hidden={!show}>
      <a href={PHONE_HREF} className="btn btn--primary callbar__call" tabIndex={show ? 0 : -1}>
        <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
      </a>
      <a href="#estimate" className="btn btn--ghost-dark callbar__est" tabIndex={show ? 0 : -1} data-cta-type="estimate">
        Free estimate
      </a>
    </div>
  );
}
