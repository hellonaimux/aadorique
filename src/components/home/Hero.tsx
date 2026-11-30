import { ImageSlot } from "@/components/site/ImageSlot";
import { homePhotos } from "@/data/home";
import { cn } from "@/lib/utils";

export function Hero() {
  const { src, alt } = homePhotos.hero;
  const hasPhoto = Boolean(src);

  return (
    <section aria-labelledby="hero-title" className="relative">
      <ImageSlot
        aspect="4/5"
        aspectLg="21/10"
        label="Hero"
        src={src}
        alt={alt}
        priority
        className="items-start justify-end border-0 p-5 max-lg:aspect-auto max-lg:h-[78svh] max-lg:min-h-[480px] lg:max-h-[86vh] lg:min-h-[540px]"
      />
      {/* A flat tint keeps the words readable on any photo. */}
      {hasPhoto ? <div aria-hidden="true" className="absolute inset-0 bg-maroon-950/25" /> : null}

      <div className="absolute inset-0 flex items-end lg:items-center">
        <div className="container-site pb-10 lg:pb-0">
          <div className={cn("max-w-[600px]", hasPhoto ? "text-ivory" : "text-ink")}>
            <p className={cn("eyebrow", hasPhoto && "text-ivory")}>The first edit</p>
            <h1 id="hero-title" className="h-display mt-4 lg:text-[76px]">
              Made to <em>be adored.</em>
            </h1>
            <p className={cn("mt-4 max-w-[36ch]", hasPhoto ? "text-ivory/90" : "text-muted-foreground")}>
              Small-batch pieces, locally sourced and aesthetically served.
            </p>
            <a
              href="#the-edit"
              className={cn("btn btn-solid mt-7", hasPhoto && "hover:border-ivory! hover:bg-ivory!")}
            >
              Shop the edit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
