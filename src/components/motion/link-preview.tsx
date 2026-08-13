"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export function LinkPreview({
  url,
  imageSrc,
  children,
  className,
  // 1.6:1, matching the 800×500 source files in /public/previews.
  width = 320,
  height = 200,
}: {
  url: string;
  imageSrc: string;
  children: React.ReactNode;
  className?: string;
  width?: number;
  height?: number;
}) {
  const [open, setOpen] = useState(false);
  const [previewable, setPreviewable] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    setPreviewable(fine && motionOk);
  }, []);

  const external = /^https?:\/\//.test(url);
  const linkClasses = cn(
    "font-medium text-pink-deep underline underline-offset-4 transition-colors hover:text-pink",
    className
  );

  const anchor = external ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClasses}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
    </a>
  ) : (
    <Link
      href={url}
      className={linkClasses}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {anchor}
      <AnimatePresence>
        {open && previewable && (
          <span
            aria-hidden
            // w-max is load-bearing: without it this absolutely-positioned box
            // shrink-to-fits against the link's own width (~115px for "People
            // Magazine"), and Tailwind's preflight `img { max-width: 100% }`
            // then squashes the preview to ~48px regardless of the width prop.
            className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 w-max -translate-x-1/2"
          >
            <motion.span
              initial={{ opacity: 0, y: 14, scale: 0.85 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: "spring", stiffness: 260, damping: 20 },
              }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="block overflow-hidden rounded-xl border border-ink/10 bg-ivory p-1 shadow-2xl shadow-ink/20"
            >
              <Image
                src={imageSrc}
                width={width}
                height={height}
                alt=""
                className="rounded-lg object-cover"
              />
            </motion.span>
          </span>
        )}
      </AnimatePresence>
    </span>
  );
}
