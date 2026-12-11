import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { BoltIcon, PhoneIcon } from "../Icons";

/** The urgent path, right under the hero: a backup or an alarm goes straight to a call. */
export default function EmergencyStrip() {
  return (
    <aside className="sos" aria-label="Septic emergency" data-cta-zone="emergency">
      <div className="container sos__inner">
        <BoltIcon className="sos__icon" aria-hidden />
        <p className="sos__text">
          <strong>Septic emergency?</strong> Sewage backing up or an alarm going off? Stop using water and call now. We answer fast.
        </p>
        <a href={PHONE_HREF} className="btn btn--primary sos__call">
          <PhoneIcon className="btn__icon" /> Call {PHONE_DISPLAY}
        </a>
      </div>
    </aside>
  );
}
