import type { CSSProperties } from "react";
import NextStep from "./NextStep";

/*
 * "How a septic system works": the four parts laid out along one line, the way the water travels,
 * from the house to the drain field. Each part names the services that look after it.
 * Photos: Pexels (free licence), see README.
 */
const STEPS = [
  {
    n: "1",
    title: "It starts at the house",
    body: "Every drain in your home empties into one line out to the tank. Slow drains or gurgling pipes usually start here.",
    services: [{ label: "Septic Repair", key: "repair" }],
    img: "/photos/how-house.jpg",
    alt: "Two-storey house with a covered porch and a wide green lawn",
    pos: "50% 60%",
  },
  {
    n: "2",
    title: "The tank does the heavy lifting",
    body: "Solids settle and break down in the tank. Risers and lids keep it easy to reach for pumping and inspection.",
    services: [
      { label: "Septic Repair", key: "repair" },
      { label: "Risers & Lids", key: "risers" },
      { label: "New Septic Systems", key: "new" },
    ],
    img: "/photos/how-tank.jpg",
    alt: "Worker setting a concrete tank section into an excavated hole",
    pos: "50% 40%",
  },
  {
    n: "3",
    title: "Pumps keep it moving",
    body: "Where gravity can't do the job, pumps, lift stations or an aerobic unit push and treat the water before it moves on.",
    services: [
      { label: "Pumps & Lift Stations", key: "pumps" },
      { label: "Aerobic Systems", key: "aerobic" },
    ],
    img: "/photos/how-pumps.jpg",
    alt: "Underground pipework and fittings exposed in an open trench",
    pos: "50% 50%",
  },
  {
    n: "4",
    title: "The drain field finishes the job",
    body: "Treated water spreads through gravel trenches and filters back into the soil. A soggy, smelly yard means it needs attention.",
    services: [{ label: "Drain Fields", key: "drainfield" }],
    img: "/photos/how-field.jpg",
    alt: "Freshly dug drain field trench lined with gravel in a suburban lot",
    pos: "50% 55%",
  },
];

export default function SystemLine() {
  return (
    <section id="how" className="section section--paper" aria-labelledby="how-title">
      <div className="container">
        <div className="sec-head sec-head--split reveal">
          <h2 id="how-title" className="sec-title--xl">Out of sight. Never out of mind.</h2>
          <p className="lead">
            A septic system is four parts on one line. When something goes wrong, it helps to know where.
          </p>
        </div>

        <ol className="line">
          {STEPS.map((s, i) => (
            <li key={s.n} className="line__step" style={{ "--i": i } as CSSProperties}>
              <span className="line__node" aria-hidden>
                {s.n}
              </span>
              <div className="line__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${s.img.replace(".jpg", "")}-800.webp`}
                  srcSet={`${s.img.replace(".jpg", "")}-480.webp 480w, ${s.img.replace(".jpg", "")}-800.webp 800w`}
                  sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 300px"
                  alt={s.alt}
                  loading="lazy"
                  width={1600}
                  height={1067}
                  style={{ objectPosition: s.pos }}
                />
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <ul className="tags" aria-label="Services for this part">
                {s.services.map((sv) => (
                  <li key={sv.key}>
                    <a href={`#service-${sv.key}`} data-flash="true" className="tag">
                      {sv.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <NextStep zone="how-end" line="Not sure which part is acting up? We'll find it and explain your options before any work starts." />
      </div>
    </section>
  );
}
