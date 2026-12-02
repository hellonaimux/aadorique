import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { site, socialHandle } from "@/config/site";

import { FacebookIcon, InstagramIcon } from "./icons";
import { Logo } from "./Logo";

const socialLink =
  "inline-flex min-h-11 items-center gap-2 text-[14px] text-ivory transition-colors duration-300 hover:text-blush lg:text-[15px]";

/** The "work in progress" panel a visitor sees over the page on arriving. */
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
    <div className="fixed inset-0 z-[60] flex h-dvh items-center justify-center p-4 lg:p-8">
      {/* The page stays visible, softened, behind the panel. */}
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-cream/60" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="launch-notice-title"
        className="relative flex max-h-full min-h-[min(640px,100%)] w-full max-w-[460px] flex-col items-center overflow-y-auto bg-logo-dark px-5 pt-12 pb-9 text-center text-ivory lg:min-h-[min(703px,100%)] lg:w-[67vw] lg:max-w-[1290px] lg:pt-12 lg:pb-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close message"
          className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-ivory/20 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-maroon lg:top-7 lg:right-7 lg:size-[52px]"
        >
          <X strokeWidth={1.6} aria-hidden="true" className="size-5" />
        </button>

        <Logo className="h-8 shrink-0 lg:h-[38px]" />

        <div className="flex flex-1 flex-col items-center justify-center py-10">
          <p className="flex items-center gap-5 text-[12px] uppercase tracking-[0.42em] lg:gap-7 lg:text-[15px]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ivory" />
            <span className="-mr-[0.42em]">{eyebrow}</span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ivory" />
          </p>
          <h2
            id="launch-notice-title"
            className="mt-7 font-serif text-[clamp(34px,10.5vw,50px)] leading-[1.08] font-normal lg:mt-9 lg:text-[clamp(44px,3.4vw,68px)]"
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
          <p className="text-[13px] uppercase tracking-[0.02em] lg:text-[14px]">Follow us:</p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-7 lg:mt-2">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className={socialLink}>
              <InstagramIcon className="size-5" />
              <span>
                <span className="sr-only">Instagram </span>
                {socialHandle(site.instagramUrl)}
              </span>
            </a>
            <a href={site.facebookUrl} target="_blank" rel="noreferrer" className={socialLink}>
              <FacebookIcon className="size-5" />
              <span>
                <span className="sr-only">Facebook </span>
                {socialHandle(site.facebookUrl)}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
