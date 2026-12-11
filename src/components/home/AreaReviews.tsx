import { REVIEW_COUNT, REVIEW_RATING, SERVICE_AREA } from "@/lib/site";
import { GoogleG, PinIcon, StarIcon } from "../Icons";
import NextStep from "./NextStep";

export default function AreaReviews() {
  return (
    <section id="area" className="section section--paper" aria-labelledby="area-title">
      <div className="container area">
        <div className="area__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/why-install.webp"
            alt="Crew setting a new concrete septic tank into a gravel-lined pit with an excavator in a home's backyard"
            width={1408}
            height={768}
            loading="lazy"
          />
        </div>

        <div className="area__panel reveal">
          <div className="area__copy">
            <h2 id="area-title">Local to South Carolina</h2>
            <p className="lead">Based here and working with South Carolina homeowners, on the soils and systems common here.</p>
          </div>

          <div className="area__where">
            <h3 className="area__sub">
              <PinIcon className="area__pin" /> Where we work
            </h3>
            {/* The towns come from lib/site.ts */}
            <ul className="area__list">
              {SERVICE_AREA.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="area__more">And the towns around them. Not sure we reach you? Call and ask.</p>
          </div>

          {/* Placeholder figures from lib/site.ts, the same ones the hero shows. Swap for the real numbers. */}
          <div className="area__proof">
            <GoogleG className="area__g" />
            <p className="area__score"><span className="visually-hidden">Google rating: </span>{REVIEW_RATING}</p>
            <div>
              <span className="area__stars" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} />
                ))}
              </span>
              <p className="area__count">{REVIEW_COUNT} Google reviews</p>
            </div>
          </div>
        </div>

        <NextStep zone="area-end" line="Not sure we cover your address? Call and ask, or send your ZIP with an estimate request." />
      </div>
    </section>
  );
}
