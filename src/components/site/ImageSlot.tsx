import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

type ImageSlotProps = {
  /** Shape on phones (and everywhere, unless aspectLg is set), e.g. "4/5". */
  aspect: string;
  /** Shape from desktop width up. */
  aspectLg?: string | undefined;
  /** Ratio text shown on desktop when the box is sized by a grid instead of aspectLg. */
  ratioLg?: string | undefined;
  /** What goes here, e.g. "Hero". Shown in the empty slot. */
  label: string;
  src?: string | undefined;
  alt?: string | undefined;
  className?: string | undefined;
  /** Set on the first picture of the page so it loads straight away. */
  priority?: boolean | undefined;
  /** For tiny slots such as thumbnails: the empty slot shows only its label. */
  compact?: boolean | undefined;
};

const ratioText = (aspect: string) => aspect.replace("/", ":");

/**
 * A picture spot that keeps its shape. Empty, it is a calm blush block naming
 * the photo it waits for; with a src it shows the photo, cropped to fit.
 */
export function ImageSlot({
  aspect,
  aspectLg,
  ratioLg,
  label,
  src,
  alt = "",
  className,
  priority = false,
  compact = false,
}: ImageSlotProps) {
  const style = {
    "--slot-ar": aspect,
    ...(aspectLg ? { "--slot-ar-lg": aspectLg } : {}),
  } as CSSProperties;
  const shape = cn("aspect-(--slot-ar) w-full", aspectLg && "lg:aspect-(--slot-ar-lg)");
  const desktopRatio = ratioLg ?? (aspectLg ? ratioText(aspectLg) : undefined);

  if (src) {
    return (
      <div style={style} className={cn("group/slot overflow-hidden bg-blush-soft", shape, className)}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover/slot:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
    );
  }

  return (
    <div
      style={style}
      className={cn(
        "flex items-center justify-center border border-hairline bg-blush-soft text-center",
        !compact && "px-3",
        shape,
        className,
      )}
    >
      {compact ? (
        <span className="text-[10px] font-medium leading-none text-muted-foreground">{label}</span>
      ) : (
        <span className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-muted-foreground">
          Photo ·{" "}
          {desktopRatio ? (
            <>
              <span className="lg:hidden">{ratioText(aspect)}</span>
              <span className="hidden lg:inline">{desktopRatio}</span>
            </>
          ) : (
            ratioText(aspect)
          )}{" "}
          · {label}
        </span>
      )}
    </div>
  );
}
