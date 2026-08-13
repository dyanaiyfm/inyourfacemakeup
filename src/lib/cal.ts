export const CAL_USERNAME =
  process.env.NEXT_PUBLIC_CAL_USERNAME ?? "dyana-aives-iyfm";

export const CAL_NAMESPACE = "inurface";

// Matches --color-pink in globals.css. Cal.com puts white labels on this, so
// it has to clear AA (~5.3:1 on white).
export const CAL_BRAND_COLOR = "#b93e6c";

export type CalEvent = "intro-15" | "makeup-lesson";

export type CalSlug = "15min" | "30min";

// A slug added here must already exist in Cal.com, or the embed renders a
// "this event type does not exist" page.
export const CAL_EVENT_SLUGS: Record<CalEvent, CalSlug> = {
  "intro-15": "15min",
  "makeup-lesson": "30min",
};

export const CAL_EVENT_LABELS: Record<CalEvent, string> = {
  "intro-15": "Free 15-minute intro call",
  "makeup-lesson": "1:1 makeup lesson (60 min)",
};

// Cal keys per-embed UI config by namespace, so embeds sharing a slug also
// share their configuration.
export function calNamespace(event: CalEvent): CalSlug {
  return CAL_EVENT_SLUGS[event];
}

export function calLink(event: CalEvent): string {
  return `${CAL_USERNAME}/${CAL_EVENT_SLUGS[event]}`;
}
