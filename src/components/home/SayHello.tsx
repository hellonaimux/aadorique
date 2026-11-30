import { Mail } from "lucide-react";

import { InstagramIcon, MessengerIcon, WhatsAppIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { site, whatsappLink } from "@/config/site";

export function SayHello() {
  return (
    <section id="contact" aria-labelledby="hello-title" className="container-site section-y">
      <Reveal className="mx-auto max-w-[880px] text-center">
        <p className="eyebrow">Say hello</p>
        <h2 id="hello-title" className="h-section mt-4">
          Questions? <em>Message us.</em>
        </h2>
        <p className="mt-5 text-muted-foreground">
          Ask about sizing, fabric or your order. We reply personally.
        </p>

        <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-outline w-full sm:w-auto">
              <WhatsAppIcon />
              WhatsApp
            </a>
          </li>
          <li>
            <a href={site.messengerUrl} target="_blank" rel="noreferrer" className="btn btn-outline w-full sm:w-auto">
              <MessengerIcon />
              Messenger
            </a>
          </li>
          <li>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-outline w-full sm:w-auto">
              <InstagramIcon />
              Instagram
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="btn btn-outline w-full sm:w-auto">
              <Mail size={20} strokeWidth={1.4} aria-hidden="true" />
              Email
            </a>
          </li>
        </ul>

        <p className="mt-10 text-[13px] tracking-[0.08em] text-muted-foreground">{site.city}</p>
      </Reveal>
    </section>
  );
}
