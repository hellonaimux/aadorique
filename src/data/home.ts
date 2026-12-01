// Homepage content that is not a product. Photos are empty until the shoot is in.
type Photo = { src: string; alt: string };

export const homePhotos: { hero: Photo; story: Photo; contact: Photo } = {
  hero: { src: "", alt: "" },
  story: { src: "", alt: "" },
  contact: { src: "", alt: "" },
};

// The three banners under the product cards: the first is the tall one on the left.
export type Banner = Photo & {
  label: string;
  link: { type: "product"; slug: string } | { type: "shop" };
};

export const banners: Banner[] = [
  { label: "Hibiscus Red", src: "", alt: "", link: { type: "product", slug: "hibiscus-red" } },
  { label: "Chocolate Brown", src: "", alt: "", link: { type: "product", slug: "chocolate-brown" } },
  { label: "Shop the edit", src: "", alt: "", link: { type: "shop" } },
];

// What customers say. Leave quote empty to show the "words go here" stand-in.
// Only add words a real customer gave you.
export type Testimonial = { quote: string; name: string };

export const testimonials: Testimonial[] = [{ quote: "", name: "" }];
