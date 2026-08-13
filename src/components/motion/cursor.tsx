"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { PlusIcon } from "lucide-react";

type CursorState = "default" | "link" | "view";

export function SiteCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 600, damping: 50, bounce: 0.001 });
  const springY = useSpring(y, { stiffness: 600, damping: 50, bounce: 0.001 });

  useEffect(() => {
    // `hover: hover` is the key mobile guard: some Android browsers/WebViews
    // misreport their primary pointer as `fine`, but a touchscreen always
    // reports `hover: none` — so the cursor can never mount on phones/tablets.
    const pointerOk = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    if (!pointerOk.matches || !motionOk) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: PointerEvent) => {
      // Touch must never position the dot: on touch-plus-mouse hybrids a
      // scroll/drag fires pointermove with pointerType "touch", which would
      // teleport the cursor onto the screen and leave it stranded there.
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    // Convertibles can flip pointer environment mid-session (tablet mode,
    // mouse unplugged) — tear the cursor down / bring it back accordingly.
    const onPointerChange = (ev: MediaQueryListEvent) => {
      setEnabled(ev.matches);
      document.documentElement.classList.toggle(
        "custom-cursor-active",
        ev.matches
      );
    };
    pointerOk.addEventListener("change", onPointerChange);
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t) return;
      if (t.closest('[data-cursor="view"]')) setState("view");
      else if (t.closest('a, button, [role="button"], [data-cal-link], input, textarea, select, label'))
        setState("link");
      else setState("default");
    };
    const onLeave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      pointerOk.removeEventListener("change", onPointerChange);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
    >
      <motion.div
        animate={{
          width: state === "view" ? 96 : state === "link" ? 40 : 14,
          height: state === "view" ? 36 : state === "link" ? 40 : 14,
        }}
        transition={{ ease: "easeInOut", duration: 0.15 }}
        className={
          "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-sm " +
          (state === "link" ? "border-2 border-pink bg-pink/20" : "bg-pink/90")
        }
      >
        <AnimatePresence>
          {state === "view" ? (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="inline-flex w-full items-center justify-center"
            >
              <span className="inline-flex items-center whitespace-nowrap text-sm font-medium text-ivory">
                View <PlusIcon className="ml-1 h-4 w-4" />
              </span>
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
