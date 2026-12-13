import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { CalInline } from "@/components/cal-inline";
import { CAL_EVENT_LABELS } from "@/lib/cal";

export const metadata: Metadata = {
  title: "Book a Session",
  description:
    "Book celebrity makeup artist Dyana Aives online — free intro calls, 1:1 makeup lessons, bridal consultations, and event makeup.",
};

const OPTIONS = [
  {
    event: "intro-15" as const,
    when: "Not sure what you need, or booking a concierge / speaking / brand project",
  },
  {
    event: "bridal-consult" as const,
    when: "You're planning wedding or bridal party makeup and want to discuss your look and timeline",
  },
  {
    event: "event-makeup" as const,
    when: "You're ready to book on-location makeup for an event, shoot, or special occasion",
  },
  {
    event: "makeup-lesson" as const,
    when: "You want hands-on 1:1 coaching for your own makeup",
  },
];

export default function BookPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <h1 className="font-display text-5xl md:text-6xl">Book a session</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        Every project starts with a conversation. If you're not sure which
        session fits, start with the free 15-minute intro call below — or jump
        straight to the right one.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {OPTIONS.map((option) => (
          <div
            key={option.event}
            className="flex flex-col border border-ink/10 bg-ivory/50 p-6"
          >
            <h2 className="font-display text-xl">
              {CAL_EVENT_LABELS[option.event]}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
              Best if: {option.when}.
            </p>
            <div className="mt-4">
              <BookButton event={option.event} variant="outline" size="sm">
                Schedule
              </BookButton>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-display text-3xl">
        Free 15-minute intro call
      </h2>
      <div className="mt-6">
        <CalInline event="intro-15" />
      </div>
    </div>
  );
}
