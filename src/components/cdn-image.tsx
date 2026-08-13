"use client";

import Image from "next/image";
import { isSanityImage, sanityLoader } from "@/lib/sanity-image";

// A client component because `loader` is a function, and functions cannot cross
// the Server Component boundary — so it is attached on this side.
export function CdnImage({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  className,
  priority,
  lqip,
}: {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
  lqip?: string;
}) {
  const remote = isSanityImage(src);
  const blur = remote && lqip ? { placeholder: "blur" as const, blurDataURL: lqip } : {};

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      className={className}
      loader={remote ? sanityLoader : undefined}
      {...blur}
    />
  );
}
