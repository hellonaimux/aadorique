import { ImageSlot } from "@/components/site/ImageSlot";
import { Reveal } from "@/components/site/Reveal";
import { moodboard, type MoodSlot } from "@/data/moodboard";
import { cn } from "@/lib/utils";

const mobileShape: Record<MoodSlot["mobile"], { span: string; aspect: string }> = {
  wide: { span: "col-span-2", aspect: "16/10" },
  portrait: { span: "col-span-1", aspect: "4/5" },
  "portrait-wide": { span: "col-span-2", aspect: "4/5" },
  square: { span: "col-span-1", aspect: "1/1" },
};

// "ratio" is the rough shape of the box on desktop, to help when cropping photos.
const desktopShape: Record<MoodSlot["desktop"], { span: string; ratio: string }> = {
  "5x4": { span: "lg:col-span-5 lg:row-span-4", ratio: "3:4" },
  "7x2": { span: "lg:col-span-7 lg:row-span-2", ratio: "2:1" },
  "3x2": { span: "lg:col-span-3 lg:row-span-2", ratio: "1:1" },
  "4x2": { span: "lg:col-span-4 lg:row-span-2", ratio: "5:4" },
  "12x2": { span: "lg:col-span-12 lg:row-span-2", ratio: "7:2" },
  "4x3": { span: "lg:col-span-4 lg:row-span-3", ratio: "4:5" },
  "8x3": { span: "lg:col-span-8 lg:row-span-3", ratio: "3:2" },
};

export function MoodBento() {
  return (
    <section id="mood" aria-labelledby="mood-title" className="border-t border-hairline bg-ivory">
      <div className="container-site section-y">
        <Reveal className="mx-auto max-w-[640px] text-center">
          <p className="eyebrow">The mood</p>
          <h2 id="mood-title" className="h-section mt-4">
            Where it <em>lives</em>
          </h2>
          <p className="mt-5 text-muted-foreground">
            The pieces, in the places and moments they belong.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-[10px] lg:mt-20 lg:auto-rows-[160px] lg:grid-cols-12 lg:gap-4">
          {moodboard.map((slot) => {
            const mobile = mobileShape[slot.mobile];
            const desktop = desktopShape[slot.desktop];
            return (
              <li key={slot.caption} className={cn("group/mood relative", mobile.span, desktop.span)}>
                <figure className="h-full">
                  <ImageSlot
                    aspect={mobile.aspect}
                    ratioLg={desktop.ratio}
                    label={slot.caption}
                    src={slot.src}
                    alt={slot.alt || slot.caption}
                    className="lg:aspect-auto lg:h-full"
                  />
                  <figcaption className="absolute bottom-2 left-2 bg-ivory px-2.5 py-1.5 text-[10px] font-medium uppercase leading-none tracking-[0.2em] text-ink transition-opacity duration-300 lg:bottom-3 lg:left-3 lg:opacity-0 lg:group-hover/mood:opacity-100 [@media(hover:none)]:opacity-100">
                    {slot.caption}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
