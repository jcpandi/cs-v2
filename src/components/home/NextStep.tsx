import { PHONE_DISPLAY, PHONE_HREF, REVIEW_COUNT, REVIEW_RATING } from "@/lib/site";
import { PhoneIcon, StarIcon } from "../Icons";

/**
 * The end of a section: one line, the call first and the estimate second, and the proof
 * a homeowner looks for beside a button. `zone` labels the spot (data-cta-zone) for analytics later.
 */
export default function NextStep({ zone, line }: { zone: string; line: string }) {
  return (
    <div className="next reveal" data-cta-zone={zone}>
      <p className="next__line">{line}</p>
      <div className="next__actions">
        <a href={PHONE_HREF} className="btn btn--primary btn--lg">
          <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
        </a>
        <a href="#estimate" className="btn btn--ghost-dark btn--lg" data-cta-type="estimate">
          Get a free estimate
        </a>
      </div>
      <p className="next__proof">
        <span className="next__stars" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} />
          ))}
        </span>
        {/* Placeholder figures from lib/site.ts */}
        <span>
          {REVIEW_RATING} from {REVIEW_COUNT} Google reviews. Licensed &amp; insured, locally owned.
        </span>
      </p>
    </div>
  );
}
