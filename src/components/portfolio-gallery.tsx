"use client";

import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogImage,
} from "@/components/motion/morphing-dialog";
import { XIcon } from "lucide-react";
import type { PortfolioImage } from "@/content/portfolio";
import { isSanityImage, sanityLoader } from "@/lib/sanity-image";

export function PortfolioGallery({ images }: { images: PortfolioImage[] }) {
  if (images.length === 0) {
    return (
      <p className="border border-ink/10 px-6 py-16 text-center leading-relaxed text-ink-soft">
        Photos for this section are on their way — check back shortly.
      </p>
    );
  }

  return (
    <div className="columns-2 gap-3 md:columns-3 md:gap-4">
      {images.map((img, i) => {
        // Sanity photos are resized by the CDN; local files go through Next's
        // optimizer, so the two coexist while the client uploads.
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
        <MorphingDialog
          // Not `src`: Sanity dedupes assets by content hash, so the same photo
          // added twice shares one URL. `id` is the array item's `_key`.
          key={img.id ?? `${img.src}#${i}`}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <MorphingDialogTrigger
            aria-label={`View larger: ${img.alt}`}
            className="mb-3 block w-full overflow-hidden md:mb-4"
          >
            <MorphingDialogImage
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="h-auto w-full"
              {...cdn}
            />
          </MorphingDialogTrigger>
          <MorphingDialogContainer>
            <MorphingDialogContent className="h-[calc(100svh-9rem)] w-[92vw] max-w-6xl">
              <MorphingDialogImage
                src={img.src}
                alt={img.alt}
                fill
                sizes="92vw"
                {...cdn}
              />
              <p className="absolute -bottom-7 left-0 right-0 text-center text-xs text-ivory/70">
                {img.alt}
              </p>
            </MorphingDialogContent>
            <MorphingDialogClose
              className="fixed right-6 top-6 h-fit w-fit rounded-full bg-ivory p-2"
              variants={{
                initial: { opacity: 0 },
                animate: {
                  opacity: 1,
                  transition: { delay: 0.3, duration: 0.1 },
                },
                exit: { opacity: 0, transition: { duration: 0 } },
              }}
            >
              <XIcon className="h-5 w-5 text-ink-soft" />
            </MorphingDialogClose>
          </MorphingDialogContainer>
        </MorphingDialog>
        );
      })}
    </div>
  );
}
