import { whatsappLink } from "@/config/site";

import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Message us on WhatsApp"
      className="fab-safe fixed z-30 inline-flex size-[52px] items-center justify-center rounded-full border border-maroon/15 bg-blush text-maroon transition-colors duration-300 hover:bg-maroon hover:text-blush"
    >
      <WhatsAppIcon width={24} height={24} />
    </a>
  );
}
