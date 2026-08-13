import type { Metadata } from "next";
import Image from "next/image";
import { BookButton } from "@/components/book-button";
import { LinkPreview } from "@/components/motion/link-preview";
import { charityWork } from "@/content/press";

export const metadata: Metadata = {
  title: "About Dyana Aives",
  description:
    "Luxury bridal & beauty makeup artist Dyana Aives — more than 30 years helping people look and feel their very best. Based in Charleston, South Carolina, available for travel.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden md:sticky md:top-28">
          <Image
            src="/about.jpg"
            alt="Placeholder portrait — replace with a professional portrait of makeup artist Dyana Aives"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-pink-deep">
            About
          </p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">
            Dyana Aives
          </h1>

          <div className="mt-6 space-y-5 leading-relaxed text-ink-soft">
            <p>
              For more than 30 years, I've had the privilege of helping people
              look and feel their very best. From brides and special events to
              television, fashion, and celebrity clients, every face receives
              the same care, attention, and artistry.
            </p>
            <p>
              My work has been featured in television, fashion, and national
              publications, but my favorite part of every appointment is
              helping each client feel confident in front of the camera and
              the mirror.
            </p>
            <p className="font-medium text-ink">
              Based in Charleston, South Carolina, and available for travel.
            </p>
          </div>

          <section className="mt-10">
            <h2 className="font-display text-2xl">Press & appearances</h2>
            <p className="mt-4 max-w-xl text-sm leading-loose text-ink-soft">
              Dyana has been featured in{" "}
              <LinkPreview
                url="https://people.com/style/beauty-app-founder-megan-obrien-petitions-sexist-south-carolina-law-preventing-freelance-work/"
                imageSrc="/previews/people-preview.jpg"
              >
                People Magazine
              </LinkPreview>
              , holds film and television credits on{" "}
              <LinkPreview
                url="https://www.imdb.com/name/nm1444931/"
                imageSrc="/previews/imdb-preview.jpg"
              >
                IMDb
              </LinkPreview>
              , and has appeared on camera as a beauty expert on{" "}
              <LinkPreview
                url="/portfolio/video"
                imageSrc="/previews/tlc-preview.jpg"
              >
                TLC&apos;s Covershot makeover show
              </LinkPreview>{" "}
              — with makeup work seen on MTV, VH1, and Bravo.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl">Charity work</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {charityWork.map((charity) => (
                <li key={charity}>{charity}</li>
              ))}
            </ul>
          </section>

          <div className="mt-10">
            <BookButton>Book Now</BookButton>
          </div>
        </div>
      </div>
    </div>
  );
}
