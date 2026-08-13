import type { Metadata } from "next";
import Link from "next/link";
import { LiteYouTube } from "@/components/lite-youtube";
import { videos } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Video",
  description:
    "Watch celebrity makeup artist Dyana Aives on camera — TLC's Covershot makeover show and more beauty-expert appearances.",
};

export default function VideoPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <p className="text-xs uppercase tracking-[0.25em] text-pink-deep">
        <Link href="/portfolio" className="hover:text-pink">
          Portfolio
        </Link>
      </p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">Video</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        High-definition makeup and hair designed to look flawless on camera for
        television, commercials, social media, and branded content — plus
        reviews, tutorials, and lifestyle content on{" "}
        <a
          href="https://www.youtube.com/user/daives"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-deep underline underline-offset-4 hover:text-pink"
        >
          the YouTube channel
        </a>
        .
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {videos.map((video) => (
          <figure key={video.id}>
            <LiteYouTube id={video.id} title={video.title} />
            <figcaption className="mt-3 font-display text-xl">
              {video.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
