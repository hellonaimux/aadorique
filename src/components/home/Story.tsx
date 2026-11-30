import { ImageSlot } from "@/components/site/ImageSlot";
import { Reveal } from "@/components/site/Reveal";
import { homePhotos } from "@/data/home";

export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="relative">
      <ImageSlot
        aspect="4/5"
        aspectLg="21/9"
        label="Our story"
        src={homePhotos.story.src}
        alt={homePhotos.story.alt}
        className="border-x-0 lg:min-h-[600px]"
      />
      <div className="px-4 lg:absolute lg:inset-0 lg:px-0">
        <div className="lg:container-site lg:flex lg:h-full lg:items-center lg:justify-end">
          <Reveal className="relative -mt-10 bg-maroon px-7 py-10 text-center text-cream sm:px-10 sm:py-12 lg:mt-0 lg:w-[440px] lg:p-12">
            <p className="eyebrow text-blush">Our story</p>
            <h2 id="story-title" className="h-section mt-4 lg:text-[48px]">
              Made to <em className="text-blush">be adored.</em>
            </h2>
            <p className="mt-6 text-cream/85">
              Aadorique is a small label from Dhaka. We make soft, considered pieces in small
              batches, locally sourced and aesthetically served, for women who like to feel a little
              extra, every day.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
