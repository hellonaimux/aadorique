import { ImageSlot } from "@/components/site/ImageSlot";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <ImageSlot
        aspect="4/5"
        aspectLg="16/9"
        label="Hero"
        alt=""
        priority
        className="border-x-0 border-t-0 max-lg:aspect-auto max-lg:h-[78svh] max-lg:min-h-[420px] lg:max-h-[88vh]"
      />
      <div className="mx-auto w-full max-w-[1320px] px-4 lg:px-10">
        <div className="relative -mt-16 border border-hairline bg-ivory px-6 py-9 sm:px-10 sm:py-12 lg:-mt-56 lg:w-[520px] lg:p-12">
          <p className="eyebrow">The first edit</p>
          <h1 id="hero-title" className="h-display mt-4 lg:text-[72px]">
            Made to <em>be adored.</em>
          </h1>
          <p className="mt-5 max-w-[34ch] text-muted-foreground">
            Small-batch pieces, locally sourced and aesthetically served.
          </p>
          <a href="#the-edit" className="btn btn-solid mt-8 w-full sm:w-auto">
            Shop the edit
          </a>
        </div>
      </div>
    </section>
  );
}
