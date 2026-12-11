"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { CheckIcon, PhoneIcon } from "../Icons";

export default function EstimateClose() {
  const [service, setService] = useState<ServiceKey | "">("");
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [pulse, setPulse] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // Service cards and the problem picker can preselect the service
  useEffect(() => {
    const on = (e: Event) => {
      setService((e as CustomEvent<ServiceKey>).detail);
      setPulse(false);
      requestAnimationFrame(() => setPulse(true));
    };
    window.addEventListener("cs:estimate", on);
    return () => window.removeEventListener("cs:estimate", on);
  }, []);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only: this form is not connected to anything yet.
    setSent(true);
  };

  return (
    <section id="estimate" className="section section--band" aria-labelledby="estimate-title">
      <div className="container est">
        <div className="est__copy">
          <h2 id="estimate-title" className="sec-title--xl">Let&apos;s get your septic system sorted.</h2>
          <p className="lead">Send a few details and we&apos;ll get back to you to talk through the job and set up an estimate.</p>

          <div className="est__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/cta-truck.webp"
              srcSet="/photos/cta-truck-sm.webp 960w, /photos/cta-truck.webp 1376w"
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt="CS Septic & Services technician standing beside a septic pump truck outside a home"
              width={1376}
              height={768}
              loading="lazy"
            />
            <div className="est__call">
              <p>Prefer to talk it through? Call us directly.</p>
              <a href={PHONE_HREF} className="est__phone">
                <PhoneIcon className="est__phone-icon" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        <div className="est__card reveal">
          {!sent ? (
            <form onSubmit={onSubmit} className="form" aria-label="Estimate request">
              <div className="form__row">
                <label className="field-wrap">
                  <span>Name</span>
                  <input
                    required
                    className="field"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="field-wrap">
                  <span>Phone</span>
                  <input required className="field" name="phone" type="tel" autoComplete="tel" placeholder="Best number to reach you" />
                </label>
              </div>
              <label className="field-wrap">
                <span>Address or ZIP</span>
                <input className="field" name="address" autoComplete="street-address" placeholder="Where's the system?" />
              </label>
              <label className="field-wrap">
                <span>Service needed</span>
                <select
                  className="field field--select svc-select"
                  data-pulse={pulse ? "true" : undefined}
                  onAnimationEnd={() => setPulse(false)}
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceKey)}
                >
                  <option value="">Not sure yet</option>
                  {SERVICES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-wrap">
                <span>Brief description</span>
                <textarea className="field field--area" rows={3} name="details" placeholder="What's going on with your system?" />
              </label>
              <button type="submit" className="btn btn--primary btn--lg btn--block">
                Request an estimate
              </button>
              <p className="form__alt">
                Rather call? Reach us at <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </p>
            </form>
          ) : (
            <div className="done" aria-live="polite">
              <span className="done__ring">
                <CheckIcon className="done__check" />
              </span>
              <h3 ref={doneRef} tabIndex={-1}>
                Thanks{name ? `, ${name.trim().split(" ")[0]}` : ""}!
              </h3>
              <p>We got your request and will be in touch soon.</p>
              <p>
                Need us sooner? Call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
