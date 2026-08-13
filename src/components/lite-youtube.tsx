"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden bg-ink">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={`Video thumbnail: ${title}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ivory/90 text-ink transition-colors group-hover:bg-blush group-hover:text-ink">
              <Play className="ml-1 h-6 w-6" fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
