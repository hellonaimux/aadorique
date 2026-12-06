// Site-wide details: the one place to edit contact details and links.
export const site = {
  brandName: "Aadorique",
  tagline: "made to be adored.",
  bio: "locally sourced, aesthetically served.",
  // Digits only, with country code, no "+".
  whatsappNumber: "8801850750788",
  messengerUrl: "https://m.me/aadorique",
  instagramUrl: "https://www.instagram.com/aadorique/",
  facebookUrl: "https://facebook.com/aadorique",
  email: "aadorique@gmail.com",
  city: "Dhaka, Bangladesh",
  // The notice bar at the very top of every page. Leave text empty to hide it.
  announcement: {
    text: "Free delivery in Bashundhara.",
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
