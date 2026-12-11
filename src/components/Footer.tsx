import { NAV, PHONE_DISPLAY, PHONE_HREF, SERVICES } from "@/lib/site";
import { PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-forest-2 pb-28 pt-16 text-white lg:pb-10 lg:pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <a href="#top" aria-label="CS Septic & Services, back to top" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-cs-white.png" alt="CS Septic & Services" className="h-16 w-auto" />
          </a>
          <p className="mt-5 max-w-xs text-white/65">
            Septic repairs, new systems and service for homeowners across South Carolina.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-flow">Explore</p>
          <ul className="space-y-2.5 text-white/70">
            <li>
              <a href="#top" className="transition-colors hover:text-white">Home</a>
            </li>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-white">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-flow">Services</p>
          <ul className="space-y-2.5 text-white/70">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <a href={`#service-${s.key}`} data-flash="true" className="transition-colors hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-flow">Contact</p>
          <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 font-display text-3xl font-bold italic transition-colors hover:text-flow">
            <PhoneIcon className="h-6 w-6 text-flow" /> {PHONE_DISPLAY}
          </a>
          <p className="mt-4 flex items-start gap-2 text-white/70">
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-flow" /> Serving homeowners across South Carolina
          </p>
          <a href="#estimate" className="mt-6 inline-flex rounded-xl bg-white/10 px-5 py-3 font-semibold transition-colors hover:bg-white/20">
            Request an Estimate
          </a>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <p className="border-t border-white/10 pt-6 text-sm text-white/50">
          © 2026 CS Septic &amp; Services. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
