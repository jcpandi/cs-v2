import { PHONE_DISPLAY, PHONE_HREF, SERVICE_AREA } from "@/lib/site";

// Every answer restates something the site already says. Nothing here is new.
const FAQ = [
  {
    q: "Where do you work?",
    a: `Homeowners across South Carolina's Upstate, including ${SERVICE_AREA.join(", ")} and the towns around them. Call with your address and we'll let you know.`,
  },
  {
    q: "Is the estimate free?",
    a: "Yes. Send a few details or call, and we'll talk through the job and set up an estimate.",
  },
  {
    q: "Sewage is backing up into the house. What should I do?",
    a: "Stop using water and call us. A backup needs attention quickly, so we'll talk it through and get someone out.",
  },
  {
    q: "Do you install new systems, or only repair them?",
    a: "Both. Building a home or replacing an old system, we take it from site evaluation to final install. We also repair and look after the system you already have.",
  },
  {
    q: "What are risers and lids for?",
    a: "They bring the tank's access up to ground level, so pumping and inspection never mean digging up the yard.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. We're properly licensed and covered on every job.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section section--paper section--ruled" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="faq__head reveal">
          <h2 id="faq-title" className="sec-title--xl">Septic questions, answered</h2>
          <div className="faq__ask">
            <p>Don&apos;t see yours? Call and ask.</p>
            <a href={PHONE_HREF} className="faq__phone">
              {PHONE_DISPLAY}
            </a>
            <a href="#estimate" className="faq__est" data-cta-type="estimate">
              Or get a free estimate
            </a>
          </div>
        </div>
        <div className="faq__list">
          {FAQ.map((f, i) => (
            <details key={f.q} className="faq__item">
              <summary>
                <span className="faq__n" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="faq__q">{f.q}</span>
                <span className="faq__icon" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
