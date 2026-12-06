import cafeWalk from "@/assets/mood/mood-cafe-walk.webp.asset.json";
import coffeeRun from "@/assets/mood/mood-coffee-run.webp.asset.json";
import hairFlip from "@/assets/mood/mood-hair-flip.webp.asset.json";
import sunniesUp from "@/assets/mood/mood-sunnies-up.webp.asset.json";

// Homepage content that is not a product. Photos are empty until the shoot is in.
type Photo = { src: string; alt: string };

export const homePhotos: { hero: Photo; story: Photo; contact: Photo } = {
  hero: { src: "", alt: "" },
  story: { src: "", alt: "" },
  contact: { src: "", alt: "" },
};

// The mood section: the owner's own outfit photos, shown as a tilted "photo dump".
// caption is the small handwritten-style line under the photo; sticker is optional.
export type MoodPhoto = Photo & {
  caption: string;
  sticker?: string;
  link: { type: "product"; slug: string } | { type: "shop" };
};

export const moodPhotos: MoodPhoto[] = [
  {
    src: hairFlip.url,
    alt: "A woman in a deep plum co-ord set and sunglasses, her long hair caught mid-swing.",
    caption: "hair flip era",
    sticker: "New drop",
    link: { type: "shop" },
  },
  {
    src: cafeWalk.url,
    alt: "A woman in the Hibiscus Red co-ord set standing outside a cafe in the sun.",
    caption: "cafe hopping",
    link: { type: "product", slug: "hibiscus-red" },
  },
  {
    src: coffeeRun.url,
    alt: "A woman in a deep plum co-ord set and sunglasses holding a takeaway coffee.",
    caption: "coffee run",
    sticker: "OOTD",
    link: { type: "shop" },
  },
  {
    src: sunniesUp.url,
    alt: "A woman in the Hibiscus Red top lifting her sunglasses onto her head.",
    caption: "sunnies up",
    link: { type: "product", slug: "hibiscus-red" },
  },
];

// Small word tags under the mood photos.
export const moodTags: string[] = ["Off duty", "Cafe girl", "Made in Dhaka", "No bad angles"];

// What customers say. Leave quote empty to show the "words go here" stand-in.
// Only add words a real customer gave you.
export type Testimonial = { quote: string; name: string };

export const testimonials: Testimonial[] = [{ quote: "", name: "" }];
