import { Layers, Mail, MessageCircle, Sprout } from "lucide-react";

import { site } from "@/config/site";

const promises = [
  { icon: Sprout, title: "Locally sourced", text: "Sourced and made close to home, in Dhaka." },
  { icon: Layers, title: "Small batches", text: "Made in small runs, never mass produced." },
  { icon: MessageCircle, title: "Order help on WhatsApp", text: "Message us and we reply personally." },
  { icon: Mail, title: "Contact us", text: `Questions? Write to us at ${site.email}` },
];

export function Promises() {
  return (
    <section aria-label="What to expect" className="bg-maroon text-cream">
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4 lg:py-14">
        {promises.map(({ icon: Icon, title, text }) => (
          <li key={title} className="min-w-0 text-center">
            <Icon size={22} strokeWidth={1.2} className="mx-auto text-blush" aria-hidden="true" />
            <p className="ui-label mt-4 text-[11px]">{title}</p>
            <p className="mx-auto mt-2 max-w-[26ch] text-[13px] leading-relaxed break-words text-cream/75">
              {text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
