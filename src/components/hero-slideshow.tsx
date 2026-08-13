"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

// `focus` vertical is well under 50% on purpose: when the hero's max-height cap
// bites on a wide, short window, the crop comes off the bottom (dress) rather
// than the top (her head).
const SLIDES = [
  {
    src: "/hero-1.jpg",
    mobileSrc: "/hero-1-mobile.jpg",
    alt: "Editorial beauty makeup by Dyana Aives — sculpted eyes and a red lip",
    focus: "41% 25%",
  },
  {
    src: "/hero-2.jpg",
    mobileSrc: "/hero-2-mobile.jpg",
    alt: "Evening makeup and hair by Dyana Aives — model in a black gown",
    focus: "29% 20%",
  },
] as const;

const HOLD_MS = 6000;

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Reduced-motion users get the first photo, held. No timer, no fade.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      HOLD_MS
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div aria-hidden={false} className="absolute inset-0 -z-10 bg-ink">
      {SLIDES.map((slide, i) => (
        <motion.div
          key={slide.src}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: i === index ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Art direction — two crops of the same photograph, not one image
              scaled: a wide banner `cover`-cropped to a phone hero cuts the
              model's head off. `sizes` keeps each device from downloading the
              other's file. */}
          <Image
            src={slide.mobileSrc}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover object-top md:hidden"
          />
          <Image
            src={slide.src}
            alt=""
            fill
            priority={i === 0}
            sizes="(max-width: 767px) 0px, 100vw"
            // `focus` travels as a CSS variable so it applies at md+ only; an
            // inline objectPosition would win at every breakpoint.
            style={{ "--focus": slide.focus } as React.CSSProperties}
            className="hidden object-cover md:block md:[object-position:var(--focus)]"
          />
        </motion.div>
      ))}
    </div>
  );
}
