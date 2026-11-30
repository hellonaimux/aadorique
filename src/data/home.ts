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

// Journal cards. SAMPLE titles and lines: replace with your real posts.
export type JournalPost = Photo & { category: string; title: string; excerpt: string };

export const journal: JournalPost[] = [
  {
    category: "Behind the edit",
    title: "How the first edit came together",
    excerpt: "From the first sketch to the final stitch, a look at how two pieces became one mood.",
    src: "",
    alt: "",
  },
  {
    category: "Styling",
    title: "One piece, three ways to wear it",
    excerpt: "Brunch, a family gathering, dinner out. Small changes that take one piece through the day.",
    src: "",
    alt: "",
  },
  {
    category: "Care",
    title: "Keeping your pieces soft for longer",
    excerpt: "A few gentle habits for washing, drying and storing the pieces you love.",
    src: "",
    alt: "",
  },
];
