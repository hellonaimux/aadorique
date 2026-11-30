// The photoshoot bento on the homepage. Add, remove or reorder freely.
// "mobile" picks the phone shape, "desktop" the desktop size (columns x rows of a 12-column grid).
export type MoodSlot = {
  caption: string;
  src: string;
  alt: string;
  mobile: "wide" | "portrait" | "portrait-wide" | "square";
  desktop: "5x4" | "7x2" | "3x2" | "4x2" | "12x2" | "4x3" | "8x3";
};

export const moodboard: MoodSlot[] = [
  { caption: "Golden hour", src: "", alt: "", mobile: "wide", desktop: "5x4" },
  { caption: "Sunday brunch", src: "", alt: "", mobile: "portrait", desktop: "7x2" },
  { caption: "Rooftop evening", src: "", alt: "", mobile: "portrait", desktop: "3x2" },
  { caption: "Family gathering", src: "", alt: "", mobile: "portrait-wide", desktop: "4x2" },
  { caption: "Quiet morning", src: "", alt: "", mobile: "square", desktop: "12x2" },
  { caption: "Dinner out", src: "", alt: "", mobile: "square", desktop: "4x3" },
  { caption: "Getting ready", src: "", alt: "", mobile: "wide", desktop: "8x3" },
];
