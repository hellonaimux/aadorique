import { Link } from "@tanstack/react-router";

import { site } from "@/config/site";

export function AnnouncementBar() {
  const { text, linkLabel } = site.announcement;
  if (!text) return null;

  return (
    <div className="bg-blush text-maroon">
      <p className="container-site flex min-h-10 flex-wrap items-center justify-center gap-x-2 py-2 text-center text-[12px] leading-snug tracking-[0.04em]">
        <span>{text}</span>
        <Link to="/" hash="the-edit" className="font-medium underline underline-offset-4">
          {linkLabel}
        </Link>
      </p>
    </div>
  );
}
