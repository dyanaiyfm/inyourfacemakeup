"use client";

import { useState } from "react";
import { CalInline } from "@/components/cal-inline";
import { cn } from "@/lib/utils";
import type { CalEvent } from "@/lib/cal";

const TABS: { event: CalEvent; label: string; blurb: string }[] = [
  {
    event: "intro-15",
    label: "Free 15-min intro",
    blurb:
      "Not sure where to start? Book a free 15-minute call to talk through what you'd like to learn.",
  },
  {
    event: "makeup-lesson",
    label: "1:1 lesson · 60 min",
    blurb:
      "A full hour of personal makeup & skincare coaching, tailored to your face, your kit, and your goals.",
  },
];

export function CoachingTabs() {
  const [active, setActive] = useState<CalEvent>("intro-15");
  const activeTab = TABS.find((t) => t.event === active)!;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Coaching session types"
        className="flex flex-wrap gap-2"
      >
        {TABS.map((tab) => (
          <button
            key={tab.event}
            role="tab"
            aria-selected={active === tab.event}
            onClick={() => setActive(tab.event)}
            className={cn(
              "border px-5 py-2.5 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink",
              active === tab.event
                ? "border-blush bg-blush text-ink"
                : "border-ink/20 text-ink hover:border-blush-deep hover:bg-blush/40"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
        {activeTab.blurb}
      </p>
      <div className="mt-6">
        <CalInline key={active} event={active} />
      </div>
    </div>
  );
}
