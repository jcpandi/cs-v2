import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { ChatIcon, CheckIcon, PhoneIcon, WrenchIcon } from "../Icons";

const REASONS = [
  {
    title: "Clear communication",
    body: "We explain what we find and what your options are, in plain language, before any work starts.",
  },
  {
    title: "Practical septic solutions",
    body: "The right fix for your system and your property, not the biggest job we can sell.",
  },
  {
    title: "Local service",
    body: "We work with South Carolina homeowners and know the soils and systems common here.",
  },
  {
    title: "Repairs, installs and upkeep",
    body: "One team for a quick repair, a brand-new system or the maintenance in between.",
  },
];

const PROCESS = [
  { n: "1", title: "You call", body: "Call and talk to a real person about your problem.", Icon: PhoneIcon },
  { n: "2", title: "We look and explain", body: "We find the cause and walk you through your options before any work starts.", Icon: ChatIcon },
  { n: "3", title: "We fix it properly", body: "The right repair, install or upkeep for your system, done once and done right.", Icon: WrenchIcon },
];

export default function WhyBand() {
  return (
    <section id="why" className="section section--band why-band" aria-labelledby="why-title">
      <div className="container">
        <div className="why">
          <div className="why__head reveal">
            <h2 id="why-title" className="why__title">
              Good service starts below the surface.
            </h2>
            <div className="why__aside">
              <p className="lead">
                Your septic system works out of sight, so you need a team you can trust to look after it.
              </p>
              <ul className="why__trust" aria-label="What you can count on">
                {["Licensed & insured", "Locally owned", "Fast response"].map((t) => (
                  <li key={t}>
                    <CheckIcon className="hero__check" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="why__actions" data-cta-zone="why">
                <a href={PHONE_HREF} className="btn btn--primary btn--lg">
                  <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
                </a>
                <a href="#estimate" className="btn btn--ghost-dark btn--lg" data-cta-type="estimate">
                  Get a free estimate
                </a>
              </div>
            </div>
          </div>

          <ul className="why__list">
            {REASONS.map((r, i) => (
              <li key={r.title} className="reveal" style={{ ["--i" as string]: i }}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="steps">
          <h3 className="steps__title">What happens when you call</h3>
          <ol className="steps__list">
            {PROCESS.map((p, i) => (
              <li key={p.n} className="reveal" style={{ ["--i" as string]: i }}>
                <span className="steps__badge" aria-hidden>
                  <p.Icon className="steps__icon" />
                </span>
                <span className="steps__n" aria-hidden>
                  {p.n}
                </span>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
