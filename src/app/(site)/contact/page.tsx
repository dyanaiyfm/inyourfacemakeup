import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { socials } from "@/content/links";
import { CONTACT_EMAIL, LOCATIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact makeup artist Dyana Aives for quotes, availability, weddings, events, lessons, and brand collaborations. Charleston, SC.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <div>
          <h1 className="font-display text-5xl md:text-6xl">Contact</h1>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Need a quote or have questions? Don't hesitate to reach out — happy
            to do a phone or email consultation to discuss your hair & makeup
            needs.
          </p>

          <div className="mt-8 space-y-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-soft">
                Email
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 block text-pink-deep underline underline-offset-4 hover:text-pink"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-soft">
                Based in
              </p>
              <p className="mt-1">
                {LOCATIONS.map((l) => `${l.city}, ${l.region}`).join(" · ")} —
                available to travel
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-soft">
                Social
              </p>
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-soft transition-colors hover:text-pink-deep"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
