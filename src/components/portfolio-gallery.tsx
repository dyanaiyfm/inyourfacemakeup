"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import type { PortfolioImage } from "@/content/portfolio";
import { isSanityImage, sanityLoader } from "@/lib/sanity-image";

/* ------------------------------------------------------------------ */
/*  Thumbnail grid item                                                */
/* ------------------------------------------------------------------ */

function Thumbnail({
  img,
  onClick,
}: {
  img: PortfolioImage;
  onClick: () => void;
}) {
  const remote = isSanityImage(img.src);
  const cdn = remote
    ? {
        loader: sanityLoader,
        ...(img.lqip
          ? { placeholder: "blur" as const, blurDataURL: img.lqip }
          : {}),
      }
    : {};

  return (
    <button
      type="button"
      aria-label={`View larger: ${img.alt}`}
      onClick={onClick}
      className="mb-3 block w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink md:mb-4"
    >
      <Image
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        sizes="(min-width: 768px) 33vw, 50vw"
        className="h-auto w-full transition-transform duration-300 hover:scale-[1.03]"
        {...cdn}
      />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Lightbox overlay with prev / next                                  */
/* ------------------------------------------------------------------ */

const btnBase =
  "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-ink-soft shadow-lg backdrop-blur-sm transition-colors hover:bg-ivory hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink sm:h-12 sm:w-12";

const navVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { delay: 0.2, duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: PortfolioImage[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const img = images[index];
  const remote = isSanityImage(img.src);
  const cdn = remote
    ? {
        loader: sanityLoader,
        ...(img.lqip
          ? { placeholder: "blur" as const, blurDataURL: img.lqip }
          : {}),
      }
    : {};

  /* Keyboard navigation */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return createPortal(
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="lb-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-ink/90"
      />

      {/* Content layer */}
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
        {/* Image with crossfade */}
        <div className="pointer-events-auto relative h-[calc(100svh-9rem)] w-[92vw] max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={img.id ?? `${img.src}#${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="92vw"
                className="object-contain"
                {...cdn}
              />
            </motion.div>
          </AnimatePresence>

          {/* Caption */}
          <p className="absolute -bottom-7 left-0 right-0 text-center text-xs text-ivory/70">
            {img.alt}
          </p>

          {/* Image counter */}
          <motion.p
            {...navVariants}
            className="absolute -bottom-7 right-0 text-xs tabular-nums text-ivory/50"
          >
            {index + 1} / {images.length}
          </motion.p>
        </div>

        {/* Navigation buttons */}
        {images.length > 1 && (
          <>
            <motion.button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              {...navVariants}
              className={`fixed left-3 top-1/2 -translate-y-1/2 ${btnBase} sm:left-5`}
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </motion.button>

            <motion.button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              {...navVariants}
              className={`fixed right-3 top-1/2 -translate-y-1/2 ${btnBase} sm:right-5`}
            >
              <ChevronRightIcon className="h-5 w-5" />
            </motion.button>
          </>
        )}

        {/* Close button */}
        <motion.button
          type="button"
          aria-label="Close lightbox"
          onClick={onClose}
          {...navVariants}
          className={`fixed right-3 top-4 ${btnBase} sm:right-5 sm:top-6`}
        >
          <XIcon className="h-5 w-5" />
        </motion.button>
      </div>
    </AnimatePresence>,
    document.body
  );
}

/* ------------------------------------------------------------------ */
/*  Public gallery component                                           */
/* ------------------------------------------------------------------ */

export function PortfolioGallery({ images }: { images: PortfolioImage[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const close = useCallback(() => setOpenIdx(null), []);
  const prev = useCallback(
    () =>
      setOpenIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length]
  );
  const next = useCallback(
    () =>
      setOpenIdx((i) => (i === null ? null : (i + 1) % images.length)),
    [images.length]
  );

  if (images.length === 0) {
    return (
      <p className="border border-ink/10 px-6 py-16 text-center leading-relaxed text-ink-soft">
        Photos for this section are on their way — check back shortly.
      </p>
    );
  }

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4">
        {images.map((img, i) => (
          <Thumbnail
            key={img.id ?? `${img.src}#${i}`}
            img={img}
            onClick={() => setOpenIdx(i)}
          />
        ))}
      </div>

      {openIdx !== null && (
        <Lightbox
          images={images}
          index={openIdx}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
}
