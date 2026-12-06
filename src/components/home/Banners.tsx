import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ImageSlot } from "@/components/site/ImageSlot";
import { Reveal } from "@/components/site/Reveal";
import { moodPhotos, moodTags, type MoodPhoto } from "@/data/home";
import { cn } from "@/lib/utils";

// Each frame leans a little, like photos dropped on a table; it straightens when picked.
const tilts = ["-rotate-2", "rotate-2", "rotate-1", "-rotate-2"];

const frame =
  "group/shot relative block bg-ivory p-2 transition-transform duration-500 ease-out hover:-translate-y-2 hover:rotate-0 focus-visible:-translate-y-2 focus-visible:rotate-0 motion-reduce:transition-none lg:p-3";

function MoodFrame({ photo, index }: { photo: MoodPhoto; index: number }) {
  const className = cn(frame, tilts[index % tilts.length]);
  const content: ReactNode = (
    <>
      {photo.sticker ? (
        <span className="ui-label absolute -left-2 -top-3 z-10 -rotate-6 bg-blush px-3 py-2 text-[10px] text-maroon lg:-left-4 lg:text-[11px]">
          {photo.sticker}
        </span>
      ) : null}
      <ImageSlot aspect="3/4" label={photo.caption} src={photo.src} alt={photo.alt} />
      <span className="flex items-baseline justify-between gap-2 px-1 pb-1 pt-3 lg:pb-2 lg:pt-4">
        <span className="font-serif text-[17px] italic leading-none text-maroon lg:text-[22px]">
          {photo.caption}
        </span>
        <span aria-hidden="true" className="ui-label text-[10px] text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>
    </>
  );

  return photo.link.type === "product" ? (
    <Link to="/product/$slug" params={{ slug: photo.link.slug }} className={className}>
      {content}
    </Link>
  ) : (
    <Link to="/shop" className={className}>
      {content}
    </Link>
  );
}

export function Banners() {
  return (
    <section id="mood" aria-labelledby="mood-title" className="overflow-hidden bg-maroon text-cream">
      <div className="container-site section-y">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-blush">The mood</p>
            <h2 id="mood-title" className="h-section mt-4 lg:text-[72px]">
              Main character, <em className="whitespace-nowrap text-blush">every day.</em>
            </h2>
          </div>
          <div className="lg:max-w-[340px] lg:pb-2">
            <p className="text-[15px] text-cream/80">
              Coffee runs, cafe corners, a little hair flip. This is how the first edit gets worn.
            </p>
            <Link
              to="/shop"
              className="btn mt-6 border-blush! bg-blush text-maroon hover:bg-transparent hover:text-blush"
            >
              Shop the look
            </Link>
          </div>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 px-1 lg:mt-20 lg:grid-cols-4 lg:gap-x-8 lg:px-4">
          {moodPhotos.map((photo, index) => (
            <li key={photo.caption} className={cn(index % 2 === 1 && "mt-10 lg:mt-16")}>
              <Reveal>
                <MoodFrame photo={photo} index={index} />
              </Reveal>
            </li>
          ))}
        </ul>

        <ul className="mt-12 flex flex-wrap gap-2 lg:mt-20 lg:justify-center lg:gap-3">
          {moodTags.map((tag) => (
            <li key={tag} className="ui-label border border-blush/30 px-3 py-2 text-[10px] text-blush lg:text-[11px]">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
