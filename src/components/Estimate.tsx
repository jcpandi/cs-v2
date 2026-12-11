"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { ArrowIcon, CheckIcon, PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CHEVRON =
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2316352b%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat";

export default function Estimate() {
  const root = useRef<HTMLElement>(null);
  const [service, setService] = useState<ServiceKey | "">("");
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  // Service cards and the problem picker can preselect the service
  useEffect(() => {
    const on = (e: Event) => {
      setService((e as CustomEvent<ServiceKey>).detail);
      gsap.fromTo(
        ".svc-select",
        { boxShadow: "0 0 0 5px rgba(217,105,43,0.55)" },
        { boxShadow: "0 0 0 0px rgba(217,105,43,0)", duration: 1.4, delay: 0.8, ease: "power2.out" }
      );
    };
    window.addEventListener("cs:estimate", on);
    return () => window.removeEventListener("cs:estimate", on);
  }, []);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".est-head > *", {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".est-head", start: "top 82%" },
        });
        gsap.from(".est-card", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".est-card", start: "top 88%" },
        });
      });
    },
    { scope: root }
  );

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only: this form is not connected to anything yet.
    gsap.to(".est-fields", { autoAlpha: 0, y: -16, duration: 0.3, ease: "power2.in", onComplete: () => setSent(true) });
  };

  useGSAP(
    () => {
      if (!sent) return;
      gsap
        .timeline()
        .from(".est-done-ring", { scale: 0, duration: 0.6, ease: "back.out(2)" })
        .from(".est-done-text > *", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.45 }, "-=0.2");
      (root.current?.querySelector(".est-done-text h3") as HTMLElement | null)?.focus();
    },
    { dependencies: [sent], scope: root }
  );

  return (
    <section id="estimate" ref={root} className="scroll-mt-20 bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="est-head lg:pt-6">
          <p className="eyebrow mb-4">Request an estimate</p>
          <h2 className="display text-[clamp(2.6rem,5.4vw,4.6rem)] text-forest">
            Let&apos;s get your septic system <span className="text-hi">sorted.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Send a few details and we&apos;ll get back to you to talk through the job and set up an estimate.
          </p>

          <div className="mt-9 rounded-3xl bg-sage/70 p-6">
            <p className="font-semibold text-forest">Prefer to talk it through?</p>
            <p className="mt-1 text-[15px] text-muted">You can always call us directly.</p>
            <a
              href={PHONE_HREF}
              className="mt-4 inline-flex items-center gap-3 font-display text-3xl font-bold italic text-forest transition-colors hover:text-hi-2"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-white">
                <PhoneIcon className="h-5 w-5" />
              </span>
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="est-card rounded-[28px] bg-cream p-6 ring-1 ring-ink/5 sm:p-10">
          {!sent ? (
            <form onSubmit={onSubmit} className="est-fields space-y-5" aria-label="Estimate request">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">Name</span>
                  <input
                    required
                    className="field"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">Phone</span>
                  <input required className="field" name="phone" type="tel" autoComplete="tel" placeholder="Best number to reach you" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">Service needed</span>
                <select
                  className={`field svc-select appearance-none pr-10 ${CHEVRON}`}
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceKey)}
                >
                  <option value="">Not sure yet</option>
                  {SERVICES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">Brief description</span>
                <textarea className="field min-h-[130px] resize-y" name="details" placeholder="What's going on with your system?" />
              </label>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-hi px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-hi-2"
              >
                Request an Estimate
                <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-center text-sm text-muted">
                Rather call? Reach us at{" "}
                <a href={PHONE_HREF} className="font-semibold text-forest underline decoration-hi underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
              </p>
            </form>
          ) : (
            <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
              <span className="est-done-ring grid h-20 w-20 place-items-center rounded-full bg-forest text-white">
                <CheckIcon className="h-10 w-10" />
              </span>
              <div className="est-done-text" aria-live="polite">
                <h3 tabIndex={-1} className="display mt-7 text-5xl text-forest outline-none">
                  Thanks{name ? `, ${name.trim().split(" ")[0]}` : ""}!
                </h3>
                <p className="mt-3 max-w-sm text-lg text-muted">We got your request and will be in touch soon.</p>
                <p className="mt-5 text-muted">
                  Need us sooner? Call{" "}
                  <a href={PHONE_HREF} className="font-semibold text-forest underline decoration-hi underline-offset-4">
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
