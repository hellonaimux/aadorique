import { Mail } from "lucide-react";

import { InstagramIcon, MessengerIcon, WhatsAppIcon } from "@/components/site/icons";
import { ImageSlot } from "@/components/site/ImageSlot";
import { Reveal } from "@/components/site/Reveal";
import { homePhotos } from "@/data/home";
import { site, whatsappLink } from "@/config/site";

const button = "btn btn-outline w-full px-4";

export function ContactBand() {
  return (
    <section id="contact" aria-labelledby="hello-title" className="relative pb-14 lg:pb-0">
      <ImageSlot
        aspect="16/10"
        aspectLg="21/8"
        label="Say hello"
        src={homePhotos.contact.src}
        alt={homePhotos.contact.alt}
        className="items-start justify-end border-x-0 border-t-0 p-5 lg:min-h-[560px]"
      />
      <div className="px-4 lg:absolute lg:inset-0 lg:px-0">
        <div className="lg:container-site lg:flex lg:h-full lg:items-center">
          <Reveal className="relative -mt-10 border border-hairline bg-ivory px-6 py-9 sm:px-10 sm:py-11 lg:mt-0 lg:w-[500px] lg:p-11">
            <p className="eyebrow">Say hello</p>
            <h2 id="hello-title" className="h-section mt-4 lg:text-[44px]">
              Questions? <em>Message us.</em>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Ask about sizing, fabric or your order. We reply personally.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className={button}>
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.messengerUrl} target="_blank" rel="noreferrer" className={button}>
                  <MessengerIcon />
                  Messenger
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noreferrer" className={button}>
                  <InstagramIcon />
                  Instagram
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={button}>
                  <Mail size={20} strokeWidth={1.4} aria-hidden="true" />
                  Email
                </a>
              </li>
            </ul>
            <p className="mt-7 text-[13px] tracking-[0.08em] text-muted-foreground">{site.city}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
