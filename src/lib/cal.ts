export const CAL_USERNAME =
  process.env.NEXT_PUBLIC_CAL_USERNAME ?? "dyana-aives-iyfm";

export const CAL_NAMESPACE = "inurface";

// Matches --color-pink in globals.css. Cal.com puts white labels on this, so
// it has to clear AA (~5.3:1 on white).
export const CAL_BRAND_COLOR = "#b93e6c";

export type CalEvent =
  | "intro-15"
  | "makeup-lesson"
  | "bridal-consult"
  | "event-makeup";

export type CalSlug =
  | "15min"
  | "30min"
  | "free-bridal-consult.-makeup-only.-bride-with-lashes-300-bridal-trial-175-bridesmaids-and-moms-150-each-junior-bridesmaids-60-flower-girls-free.-travel-and-before-8-am-fees-may-apply"
  | "on-location-event-makeup-starting-at-150.-travel-and-before-8-am-fees-may-apply";

// A slug added here must already exist in Cal.com, or the embed renders a
// "this event type does not exist" page.
export const CAL_EVENT_SLUGS: Record<CalEvent, CalSlug> = {
  "intro-15": "15min",
  "makeup-lesson": "30min",
  "bridal-consult":
    "free-bridal-consult.-makeup-only.-bride-with-lashes-300-bridal-trial-175-bridesmaids-and-moms-150-each-junior-bridesmaids-60-flower-girls-free.-travel-and-before-8-am-fees-may-apply",
  "event-makeup":
    "on-location-event-makeup-starting-at-150.-travel-and-before-8-am-fees-may-apply",
};

export const CAL_EVENT_LABELS: Record<CalEvent, string> = {
  "intro-15": "Free 15-minute intro call",
  "makeup-lesson": "1:1 makeup lesson (60 min)",
  "bridal-consult": "Free bridal consultation (30 min)",
  "event-makeup": "On-location event makeup (60 min)",
};

// Cal keys per-embed UI config by namespace, so each event gets its own short
// namespace key.
export function calNamespace(event: CalEvent): CalEvent {
  return event;
}

export function calLink(event: CalEvent): string {
  return `${CAL_USERNAME}/${CAL_EVENT_SLUGS[event]}`;
}
