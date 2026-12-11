"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/site";
import { requestEstimate } from "@/lib/estimate";
import { ArrowIcon } from "../Icons";
import NextStep from "./NextStep";

/*
 * Services as an index: six big rows on the right, one photo stage on the left that follows
 * whichever row is hovered or focused. Each row still carries its own photo for small screens,
 * so nothing depends on the stage. Ids, the flash target and the estimate buttons are unchanged.
 */
export default function ServicesGrid() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="section section--paper" aria-labelledby="services-title">
      <div className="container">
        <div className="sec-head sec-head--split reveal">
          <h2 id="services-title" className="sec-title--xl">Septic work, start to finish</h2>
          <p className="lead">
            One local crew for a quick repair, a brand-new system or the upkeep in between.
          </p>
        </div>

        <div className="svc" ref={(el) => el?.setAttribute("data-js", "")}>
          <div className="svc__stage" aria-hidden>
            {SERVICES.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.key}
                src={s.image}
                alt=""
                width={1000}
                height={750}
                loading="lazy"
                data-on={active === i ? "true" : undefined}
              />
            ))}
            <span className="svc__stage-label">{SERVICES[active].title}</span>
          </div>

          <ul className="svc__list">
            {SERVICES.map((s, i) => (
              <li
                key={s.key}
                id={`service-${s.key}`}
                className="svc-card svc__row"
                data-on={active === i ? "true" : undefined}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <div className="svc__thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image.replace(".webp", "-480.webp")} alt={s.alt} width={1000} height={750} loading="lazy" />
                </div>
                <div className="svc__body">
                  <h3>{s.title}</h3>
                  <p>{s.blurb}</p>
                </div>
                <button type="button" className="svc__cta" data-cta-type="estimate" data-cta={`services-${s.key}`} onClick={() => requestEstimate(s.key)}>
                  Get an estimate<span className="visually-hidden"> for {s.title.toLowerCase()}</span>
                  <ArrowIcon className="svc__arrow" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <NextStep zone="services-end" line="Not sure which service you need? Tell us what's happening and we'll point you to the right fix." />
      </div>
    </section>
  );
}
