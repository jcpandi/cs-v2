"use client";

import { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "../Icons";

/** Sticky bottom bar on phones: tap to call or jump to the estimate form. Shows after the hero. */
export default function CallBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="callbar" data-show={show ? "true" : undefined}>
      <a href={PHONE_HREF} className="btn btn--primary callbar__call" tabIndex={show ? 0 : -1}>
        <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
      </a>
      <a href="#estimate" className="btn btn--ghost-dark" tabIndex={show ? 0 : -1}>
        Estimate
      </a>
    </div>
  );
}
