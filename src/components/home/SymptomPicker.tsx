"use client";

import { useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { requestEstimate } from "@/lib/estimate";
import { PhoneIcon } from "../Icons";

type Symptom = {
  label: string;
  hint: string;
  services: ServiceKey[];
  next: string;
  callFirst: boolean;
};

const SYMPTOMS: Symptom[] = [
  {
    label: "Slow or gurgling drains",
    hint: "Water takes a while to go down, or pipes gurgle after a flush.",
    services: ["repair", "risers"],
    next: "This can come from a few places in the line or the tank. Tell us what you're noticing and we'll take a look.",
    callFirst: false,
  },
  {
    label: "Sewage odors",
    hint: "A smell inside the house or around the yard and tank.",
    services: ["repair", "risers"],
    next: "Odors are worth checking soon. Give us a call and we'll help you work out the next step.",
    callFirst: true,
  },
  {
    label: "Backed-up system",
    hint: "Water or waste coming back up into tubs, sinks or toilets.",
    services: ["repair", "pumps"],
    next: "A backup needs attention quickly. Call us so we can talk it through and get someone out.",
    callFirst: true,
  },
  {
    label: "Soggy or wet yard",
    hint: "Standing water or spongy ground near the tank or drain field.",
    services: ["drainfield", "repair"],
    next: "Wet ground near the system can have several causes. Request an estimate and we'll come take a look.",
    callFirst: false,
  },
  {
    label: "Pump alarm going off",
    hint: "A buzzer or light on your pump or aerobic system control panel.",
    services: ["pumps", "aerobic"],
    next: "An alarm means the system wants attention. Call us and we'll help you figure out what to do next.",
    callFirst: true,
  },
];

export default function SymptomPicker() {
  const [picked, setPicked] = useState(0);
  const sym = SYMPTOMS[picked];
  const related = sym.services.map((k) => SERVICES.find((s) => s.key === k)!);

  const call = (
    <a href={PHONE_HREF} className={`btn ${sym.callFirst ? "btn--primary" : "btn--ghost-dark"}`}>
      <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
    </a>
  );
  const estimate = (
    <button
      type="button"
      data-cta-type="estimate"
      onClick={() => requestEstimate(sym.services[0])}
      className={`btn ${sym.callFirst ? "btn--ghost-dark" : "btn--primary"}`}
    >
      Get a free estimate
    </button>
  );

  return (
    <section id="problems" className="section section--band" aria-labelledby="problems-title">
      <div className="container">
        <div className="sec-head sec-head--split reveal">
          <h2 id="problems-title" className="sec-title--xl">Something not working right?</h2>
          <p className="lead">Pick what you&apos;re noticing to see the services that usually help and the best way to reach us.</p>
        </div>

        <div className="pick">
          <div role="radiogroup" aria-label="What are you noticing?" className="pick__list">
            {SYMPTOMS.map((s, i) => {
              const on = picked === i;
              return (
                <button
                  key={s.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-controls="pb-answer"
                  tabIndex={on ? 0 : -1}
                  className="pick__opt"
                  onClick={() => setPicked(i)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    const n = (i + (e.key === "ArrowDown" ? 1 : SYMPTOMS.length - 1)) % SYMPTOMS.length;
                    setPicked(n);
                    (e.currentTarget.parentElement!.children[n] as HTMLElement).focus();
                  }}
                >
                  <span className="pick__n" aria-hidden>{i + 1}</span>
                  <span className="pick__text">
                    <span className="pick__label">{s.label}</span>
                    <span className="pick__hint">{s.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pick__panel" id="pb-answer" aria-live="polite" data-urgent={sym.callFirst ? "true" : undefined}>
            <p className="pick__flag">{sym.callFirst ? "Best to call us first" : "An estimate is a good next step"}</p>
            <div className="pick__swap" key={picked}>
            <h3 className="pick__title">{sym.label}</h3>
            <p className="pick__next">{sym.next}</p>

            <p className="pick__sub">Services that often help</p>
            <ul className="tags">
              {related.map((s) => (
                <li key={s.key}>
                  <a href={`#service-${s.key}`} data-flash="true" className="tag">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pick__actions">
              {sym.callFirst ? (
                <>
                  {call}
                  {estimate}
                </>
              ) : (
                <>
                  {estimate}
                  {call}
                </>
              )}
            </div>
            </div>

            <p className="pick__note">
              This is general guidance, not a diagnosis. Every system is different, and we&apos;ll only know what&apos;s
              going on once we&apos;ve taken a look. If sewage is backing up into your home, avoid using water and call us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
