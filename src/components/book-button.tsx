"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { buttonVariants, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CAL_BRAND_COLOR,
  CAL_NAMESPACE,
  calLink,
  type CalEvent,
} from "@/lib/cal";

type BookButtonProps = {
  event?: CalEvent;
  children: React.ReactNode;
  className?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
};

export function BookButton({
  event = "intro-15",
  children,
  className,
  variant = "default",
  size = "default",
}: BookButtonProps) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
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
  }, []);

  return (
    <button
      type="button"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={calLink(event)}
      data-cal-config='{"layout":"month_view","theme":"light","useSlotsViewOnSmallScreen":"true"}'
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children}
    </button>
  );
}
