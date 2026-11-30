import { useState } from "react";

import { Reveal } from "@/components/site/Reveal";
import { testimonials } from "@/data/home";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active] ?? testimonials[0];
  if (!current) return null;

  return (
    <section aria-labelledby="words-title" className="bg-cream">
      <Reveal className="container-site section-y text-center">
        <p aria-hidden="true" className="font-serif text-[88px] leading-[0.6] text-blush">
          &ldquo;
        </p>
        <h2 id="words-title" className="eyebrow mt-2">
          Kind words
        </h2>
        <figure className="mx-auto mt-6 max-w-[780px]" aria-live="polite">
          <blockquote
            className={cn(
              "font-serif text-[clamp(24px,5.2vw,36px)] leading-[1.25] font-medium",
              !current.quote && "italic text-muted-foreground",
            )}
          >
            {current.quote || "A customer's own words will go here."}
          </blockquote>
          <figcaption className="ui-label mt-6 text-[11px] text-muted-foreground">
            {current.name || "Customer name"}
          </figcaption>
        </figure>

        {testimonials.length > 1 ? (
          <div className="mt-6 flex justify-center">
            {testimonials.map((item, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show words from ${item.name || `customer ${index + 1}`}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => setActive(index)}
                className="inline-flex size-11 items-center justify-center"
              >
                <span
                  className={cn(
                    "size-2.5 rounded-full border border-maroon transition-colors duration-300",
                    index === active ? "bg-maroon" : "bg-transparent",
                  )}
                />
              </button>
            ))}
          </div>
        ) : null}
      </Reveal>
    </section>
  );
}
