"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const transition = {
  type: "spring" as const,
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  // NOT Framer's 0.001 defaults: at that threshold the spring keeps "running"
  // long after it looks finished, holding the frame loop and layoutId
  // measurement pass open — competing for the frames the fade-in needs.
  restDelta: 0.01,
  restSpeed: 0.01,
};

// Opacity is pulled onto a fixed tween because a spring starts slow (~17%
// opaque at 50ms), leaving the panel readable-through — badly so when frames
// drop. Scale and y keep the spring feel.
const panelTransition = {
  ...transition,
  opacity: { duration: 0.18, ease: "easeOut" as const },
};

export function Menu({
  setActive,
  children,
  className,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setActive(null)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setActive(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(null);
      }}
      className={cn("relative flex items-center gap-7", className)}
    >
      {children}
    </nav>
  );
}

export function MenuItem({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string | null) => void;
  active: string | null;
  item: string;
  children: React.ReactNode;
}) {
  const open = active === item;

  return (
    <div className="relative">
      {/* Trigger lives on the BUTTON only — never on the wrapper. The panel is
          a child of this wrapper, so a wrapper-level mouseenter re-fires while
          the panel animates out, reopening the menu from below. */}
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onMouseEnter={() => setActive(item)}
        onFocus={() => setActive(item)}
        onClick={() => setActive(open ? null : item)}
        className={cn(
          "cursor-pointer text-sm tracking-wide transition-colors hover:text-pink",
          open ? "text-pink" : "text-ink/80"
        )}
      >
        {item}
      </button>

      {/* Deliberately NOT wrapped in AnimatePresence. An `exit` animation keeps
          the outgoing panel mounted while the incoming one mounts — two live
          `layoutId="dropdown"` nodes at once, which makes Motion project one
          onto the other's box (the panel stretches) and crossfades it
          readable-through. Unmounting immediately is the hand-off `layoutId`
          is designed for, and it keeps the Portfolio <-> Services morph. */}
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={panelTransition}
          className="absolute left-1/2 top-full -translate-x-1/2 pt-5"
        >
          <motion.div
            transition={transition}
            layoutId="dropdown"
            className="overflow-hidden rounded-2xl border border-ink/10 bg-ivory shadow-2xl shadow-ink/20"
          >
            <motion.div layout className="h-full w-max p-4">
              {children}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export function HoveredLink({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "text-sm text-ink-soft transition-colors hover:text-pink",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function ProductItem({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
}) {
  return (
    <Link href={href} className="group flex items-center gap-3">
      <Image
        src={src}
        width={112}
        height={64}
        alt={`${title} portfolio preview`}
        loading="eager"
        unoptimized
        className="h-16 w-28 shrink-0 rounded-md object-cover"
      />
      <div>
        <h4 className="mb-0.5 font-display text-base transition-colors group-hover:text-pink">
          {title}
        </h4>
        <p className="max-w-44 text-xs leading-snug text-ink-soft">
          {description}
        </p>
      </div>
    </Link>
  );
}