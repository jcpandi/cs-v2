import { HOME_NAV, PHONE_DISPLAY, PHONE_HREF, SERVICES } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr__mast">
          <a href="#top" className="ftr__logo" aria-label="CS Septic & Services, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-cs-white.webp" alt="CS Septic & Services" width={720} height={370} />
          </a>
          <div className="ftr__call">
            <p>Septic repairs, new systems and service for homeowners across South Carolina.</p>
            <a href={PHONE_HREF} className="ftr__phone">
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="ftr__cols">
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <a href={`#service-${s.key}`} data-flash="true">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer">
            <h2>On this page</h2>
            <ul>
              {HOME_NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href="#estimate">Request an estimate</a>
              </li>
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </li>
              <li>Serving homeowners across South Carolina</li>
              <li className="ftr__placeholder">License number: [placeholder]</li>
            </ul>
          </div>
        </div>

        <div className="ftr__base">
          <p>© 2026 CS Septic &amp; Services. All rights reserved.</p>
          <p>Some photos: Pexels, used under the Pexels license.</p>
        </div>
      </div>
    </footer>
  );
}
