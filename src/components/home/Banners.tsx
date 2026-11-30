import { Link } from "@tanstack/react-router";

import { ImageSlot } from "@/components/site/ImageSlot";
import { Reveal } from "@/components/site/Reveal";
import { banners, type Banner } from "@/data/home";
import { cn } from "@/lib/utils";

const tile = "group/banner relative block h-full";

function BannerTile({ banner, tall }: { banner: Banner; tall: boolean }) {
  const content = (
    <>
      <ImageSlot
        aspect="4/5"
        ratioLg={tall ? "4:5" : "5:3"}
        label={banner.label}
        src={banner.src}
        alt={banner.alt}
        className={cn("items-start pt-4", !tall && "lg:aspect-auto lg:h-full")}
      />
      <span className="absolute inset-0 flex items-center justify-center p-3">
        <span className="ui-label bg-ivory px-4 py-3 text-center text-[11px] text-maroon transition-colors duration-300 group-hover/banner:bg-maroon group-hover/banner:text-cream">
          {banner.label}
        </span>
      </span>
    </>
  );

  return banner.link.type === "product" ? (
    <Link to="/product/$slug" params={{ slug: banner.link.slug }} className={tile}>
      {content}
    </Link>
  ) : (
    <Link to="/shop" className={tile}>
      {content}
    </Link>
  );
}

export function Banners() {
  return (
    <section id="mood" aria-labelledby="mood-title" className="border-t border-hairline">
      <div className="container-site section-y">
        <Reveal className="text-center">
          <p className="eyebrow">The mood</p>
          <h2 id="mood-title" className="h-section mt-4">
            Where it <em>lives</em>
          </h2>
        </Reveal>

        <ul className="mx-auto mt-10 grid max-w-[1120px] grid-cols-2 gap-3 lg:mt-16 lg:grid-rows-2 lg:gap-5">
          {banners.map((banner, index) => (
            <li
              key={banner.label}
              className={cn(index === 0 && "col-span-2 lg:col-span-1 lg:row-span-2")}
            >
              <BannerTile banner={banner} tall={index === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
