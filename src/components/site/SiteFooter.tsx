import { Link } from "@tanstack/react-router";
import { Layers, MessageCircle, Sprout } from "lucide-react";

import { site, whatsappLink } from "@/config/site";

import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

const trust = [
  { icon: Sprout, label: "Locally sourced" },
  { icon: Layers, label: "Small batches" },
  { icon: MessageCircle, label: "Order help on WhatsApp" },
];

const footerLink =
  "ui-label inline-flex min-h-11 items-center text-cream/80 transition-colors duration-300 hover:text-blush";
const social =
  "inline-flex size-11 items-center justify-center border border-blush/25 text-blush transition-colors duration-300 hover:bg-blush hover:text-maroon-950";

export function SiteFooter() {
  return (
    <footer className="bg-maroon-950 text-cream">
      <div className="border-b border-blush/15">
        <ul className="container-site grid gap-4 py-7 sm:grid-cols-3 sm:gap-6">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 sm:justify-center">
              <Icon size={18} strokeWidth={1.3} className="shrink-0 text-blush" aria-hidden="true" />
              <span className="ui-label text-cream/85">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-site flex flex-col gap-10 py-12 lg:flex-row lg:items-start lg:justify-between lg:py-16">
        <div>
          <Logo className="h-8" />
          <p className="mt-4 font-serif text-xl italic text-blush">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col lg:flex-row lg:gap-10">
          <Link to="/shop" className={footerLink}>
            Shop
          </Link>
          <Link to="/" hash="story" className={footerLink}>
            Our Story
          </Link>
          <Link to="/contact" className={footerLink}>
            Contact
          </Link>
        </nav>

        <div className="flex gap-3">
          <a href={site.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className={social}>
            <InstagramIcon />
          </a>
          <a href={site.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook" className={social}>
            <FacebookIcon />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={social}>
            <WhatsAppIcon />
          </a>
        </div>
      </div>

      <div className="border-t border-blush/15">
        <p className="container-site py-6 pr-20 text-[12px] tracking-[0.08em] text-cream/60">
          © {site.brandName} · {site.city}
        </p>
      </div>
    </footer>
  );
}
