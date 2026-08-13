import type { Metadata } from "next";
import { CoachingTabs } from "@/components/coaching-tabs";

export const metadata: Metadata = {
  title: "1:1 Coaching",
  description:
    "Book 1:1 makeup and skincare lessons online with celebrity makeup artist Dyana Aives — 60-minute sessions and a free 15-minute intro call.",
};

export default function CoachingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <p className="text-xs uppercase tracking-[0.25em] text-pink-deep">
        Coaching
      </p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">
        1:1 makeup & skincare lessons
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        Learn directly from a working celebrity makeup artist and former
        instructor. Sessions are tailored to you — your face, your kit, your
        goals.
      </p>

      <ul className="mt-6 flex max-w-2xl flex-wrap gap-x-8 gap-y-2 text-sm text-ink-soft">
        <li>· 60-minute video sessions</li>
        <li>· Free 15-minute intro call</li>
        <li>· Beginner to aspiring pro</li>
      </ul>

      <div className="mt-12">
        <CoachingTabs />
      </div>
    </div>
  );
}
