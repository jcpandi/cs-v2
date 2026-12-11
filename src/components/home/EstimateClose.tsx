"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { CheckIcon, PhoneIcon, ShieldIcon } from "../Icons";

type Field = "name" | "phone" | "zip";
const digits = (v: string) => v.replace(/\D/g, "");
const CHECKS: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().length < 2 ? "Please add your name." : ""),
  phone: (v) => (digits(v).length < 10 ? "Please add a 10-digit phone number." : ""),
  zip: (v) => (/^\d{5}$/.test(v.trim()) ? "" : "Please add a 5-digit ZIP code."),
};

export default function EstimateClose() {
  const [service, setService] = useState<ServiceKey | "">("");
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [pulse, setPulse] = useState(false);
  const [values, setValues] = useState<Record<Field, string>>({ name: "", phone: "", zip: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const doneRef = useRef<HTMLHeadingElement>(null);

  const set = (f: Field, v: string) => {
    setValues((o) => ({ ...o, [f]: v }));
    if (f === "name") setName(v);
    if (errors[f]) setErrors((o) => ({ ...o, [f]: CHECKS[f](v) }));
  };
  const check = (f: Field) => setErrors((o) => ({ ...o, [f]: CHECKS[f](values[f]) }));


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
    const found = Object.fromEntries((Object.keys(CHECKS) as Field[]).map((f) => [f, CHECKS[f](values[f])])) as Record<Field, string>;
    setErrors(found);
    const first = (Object.keys(found) as Field[]).find((f) => found[f]);
    if (first) {
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Front end only for now: nothing is sent anywhere, the thank-you state shows locally.
    setSent(true);
  };

  return (
    <section id="estimate" className="section section--band" aria-labelledby="estimate-title">
      <div className="container est">
        <div className="est__head">
          <h2 id="estimate-title" className="sec-title--xl">Let&apos;s get your septic system sorted.</h2>
          <p className="lead">Send a few details and we&apos;ll get back to you to talk through the job and set up an estimate.</p>
          <ul className="est__trust" aria-label="Our promise">
            {["Free estimate, no obligation", "The right fix, not the biggest job", "Licensed & insured, locally owned"].map((t) => (
              <li key={t}>
                <CheckIcon className="est__check" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="est__copy">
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
            <form onSubmit={onSubmit} className="form" aria-label="Estimate request" noValidate>
              <p className="form__intro">Takes about a minute. Free, with no obligation.</p>
              <div className="form__row">
                <Input f="name" label="Name" autoComplete="name" placeholder="Your name" values={values} errors={errors} set={set} check={check} />
                <Input f="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 555-5555" values={values} errors={errors} set={set} check={check} />
              </div>
              <Input f="zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" placeholder="e.g. 29601" maxLength={5} values={values} errors={errors} set={set} check={check} />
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
                <span>
                  What&apos;s going on? <span className="field-opt">(optional)</span>
                </span>
                <textarea className="field field--area" rows={3} name="details" placeholder="A slow drain, an alarm, a new build..." />
              </label>
              <button type="submit" className="btn btn--primary btn--lg btn--block" data-cta="estimate-form">
                Get my free estimate
              </button>
              <p className="form__privacy">
                <ShieldIcon className="form__shield" aria-hidden />
                We only use your details to contact you about this job. No spam, never shared.
              </p>
              <p className="form__alt">
                Rather talk now? Call <a href={PHONE_HREF} data-cta="estimate-form">{PHONE_DISPLAY}</a>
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
              <p>We got your request and will call you back soon to set up your estimate.</p>
              <p>Need us sooner? Call now and we&apos;ll pick it up from here.</p>
              <a href={PHONE_HREF} className="btn btn--primary btn--lg" data-cta="estimate-success">
                <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

type InputProps = {
  f: Field;
  label: string;
  values: Record<Field, string>;
  errors: Partial<Record<Field, string>>;
  set: (f: Field, v: string) => void;
  check: (f: Field) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "value" | "onChange" | "onBlur">;

/** A required field with its error said under it and tied to it for screen readers. */
function Input({ f, label, values, errors, set, check, ...rest }: InputProps) {
  const err = errors[f];
  return (
    <label className="field-wrap">
      <span>{label}</span>
      <input
        {...rest}
        required
        className="field"
        name={f}
        value={values[f]}
        onChange={(e) => set(f, e.target.value)}
        onBlur={() => values[f] && check(f)}
        aria-invalid={err ? true : undefined}
        aria-describedby={err ? `${f}-err` : undefined}
      />
      {err && (
        <span id={`${f}-err`} className="field-err" role="alert">
          {err}
        </span>
      )}
    </label>
  );
}
