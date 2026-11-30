// Site-wide details. Everything here is a placeholder until edited.
export const site = {
  brandName: "Aadorique",
  tagline: "made to be adored.",
  bio: "locally sourced, aesthetically served.",
  // EDIT: digits only, with country code, no "+" (e.g. 8801712345678).
  whatsappNumber: "8801XXXXXXXXX",
  // EDIT: your real page links.
  messengerUrl: "https://m.me/your-page",
  instagramUrl: "https://instagram.com/your-handle",
  facebookUrl: "https://facebook.com/your-page",
  email: "hello@example.com",
  city: "Dhaka, Bangladesh",
  // The notice bar at the very top of every page. Leave text empty to hide it.
  announcement: {
    text: "The first edit is here. Two small-batch pieces, made in Dhaka.",
    linkLabel: "Shop now",
  },
} as const;

export const whatsappGreeting = "Hi Aadorique, I have a question.";

/** A wa.me link that opens a chat with the shop, with the message already typed. */
export function whatsappLink(
  text: string = whatsappGreeting,
  number: string = site.whatsappNumber,
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
