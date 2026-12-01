// Site-wide details. Everything here is a placeholder until edited.
export const site = {
  brandName: "Aadorique",
  tagline: "made to be adored.",
  bio: "locally sourced, aesthetically served.",
  // EDIT: digits only, with country code, no "+" (e.g. 8801712345678).
  whatsappNumber: "8801XXXXXXXXX",
  // EDIT: your real page links.
  messengerUrl: "https://m.me/your-page",
  instagramUrl: "https://instagram.com/aadorique",
  facebookUrl: "https://facebook.com/aadorique",
  email: "hello@example.com",
  city: "Dhaka, Bangladesh",
  // The notice bar at the very top of every page. Leave text empty to hide it.
  announcement: {
    text: "The first edit is here. Two small-batch pieces, made in Dhaka.",
    linkLabel: "Shop now",
  },
  // The full-screen "work in progress" message shown on arriving.
  // Set enabled to false on launch day to switch it off.
  launchNotice: {
    enabled: true,
    eyebrow: "Work in progress",
    headingLines: ["Our Website Is", "Brewing...", "Launching Soon!"],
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

/** The "/name" part of a social page link, e.g. "/aadorique". */
export function socialHandle(url: string): string {
  const name = url.replace(/\/+$/, "").split("/").pop() ?? "";
  return `/${name}`;
}
