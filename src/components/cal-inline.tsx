"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { cn } from "@/lib/utils";
import {
  CAL_BRAND_COLOR,
  calLink,
  calNamespace,
  type CalEvent,
} from "@/lib/cal";

// The `cal("ui", …)` call carries the brand colour into the iframe. Cal keys
// that config by namespace and the inline embeds use a different namespace from
// the popup button, so without it they render in Cal.com's default blue.
export function CalInline({
  event,
  className,
}: {
  event: CalEvent;
  className?: string;
}) {
  const namespace = calNamespace(event);

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace });
      cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: false,
        cssVarsPerTheme: {
          light: { "cal-brand": CAL_BRAND_COLOR },
          dark: { "cal-brand": CAL_BRAND_COLOR },
        },
      });
    })();
  }, [namespace]);

  return (
    <div className={cn("relative min-h-[640px]", className)}>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 animate-pulse bg-ivory-deep"
      />
      <Cal
        namespace={namespace}
        calLink={calLink(event)}
        style={{ width: "100%", height: "100%", minHeight: "640px" }}
        config={{
          layout: "month_view",
          theme: "light",
          useSlotsViewOnSmallScreen: "true",
        }}
      />
    </div>
  );
}
