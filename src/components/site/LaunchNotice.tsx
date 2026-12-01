import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { site, socialHandle } from "@/config/site";

import { FacebookIcon, InstagramIcon } from "./icons";
import { Logo } from "./Logo";

const socialLink =
  "inline-flex min-h-11 items-center gap-2.5 text-[14px] text-ivory transition-colors duration-300 hover:text-blush lg:text-[18px]";

/** The full-screen "work in progress" message a visitor sees on arriving. */
export function LaunchNotice({ onClose }: { onClose: () => void }) {
  const { eyebrow, headingLines } = site.launchNotice;
  const [first, second, ...rest] = headingLines;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="launch-notice-title"
      className="fixed inset-0 z-[60] flex h-dvh flex-col items-center overflow-y-auto bg-logo-dark px-5 pt-14 pb-12 text-center text-ivory lg:pt-16 lg:pb-14"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close message"
        className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-ivory/20 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-maroon lg:top-9 lg:right-9 lg:size-16"
      >
        <X strokeWidth={1.6} aria-hidden="true" className="size-5 lg:size-7" />
      </button>

      <Logo className="h-9 shrink-0 lg:h-12" />

      <div className="flex flex-1 flex-col items-center justify-center py-12">
        <p className="flex items-center gap-5 text-[13px] uppercase tracking-[0.42em] lg:gap-8 lg:text-[18px]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ivory" />
          <span className="-mr-[0.42em]">{eyebrow}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ivory" />
        </p>
        <h2
          id="launch-notice-title"
          className="mt-8 font-serif text-[clamp(38px,11.4vw,58px)] leading-[1.08] font-normal lg:mt-10 lg:text-[clamp(60px,5vw,92px)]"
        >
          {first} <br className="lg:hidden" />
          {second}
          {rest.map((line) => (
            <span key={line}>
              <br />
              {line}
            </span>
          ))}
        </h2>
      </div>

      <div className="shrink-0">
        <p className="text-[13px] uppercase tracking-[0.02em] lg:text-[18px]">Follow us:</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-7 lg:mt-4 lg:gap-x-10">
          <a href={site.instagramUrl} target="_blank" rel="noreferrer" className={socialLink}>
            <InstagramIcon className="size-5 lg:size-6" />
            <span>
              <span className="sr-only">Instagram </span>
              {socialHandle(site.instagramUrl)}
            </span>
          </a>
          <a href={site.facebookUrl} target="_blank" rel="noreferrer" className={socialLink}>
            <FacebookIcon className="size-5 lg:size-6" />
            <span>
              <span className="sr-only">Facebook </span>
              {socialHandle(site.facebookUrl)}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
