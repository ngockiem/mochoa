import { Flower2 } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { cn } from "@/lib/utils";

export function BotanicalDivider({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2.5 my-gutter-sm w-64 sm:w-80 mx-auto",
        className
      )}
      aria-hidden="true"
    >
      <span
        className={cn(
          "h-px flex-1",
          light
            ? "bg-gradient-to-r from-transparent via-sage-green/60 to-sage-green"
            : "bg-gradient-to-r from-transparent via-light-primary/50 to-light-primary/70"
        )}
      />
      <span className="w-2 h-2 rounded-full bg-sage-green/80 shrink-0" />
      <span className="w-6 h-6 rounded-full bg-dusty-rose/45 flex items-center justify-center shrink-0">
        <Flower2
          className={cn(
            "w-3.5 h-3.5",
            light ? "text-warm-ivory" : "text-light-primary"
          )}
          strokeWidth={1.6}
        />
      </span>
      <span className="w-2 h-2 rounded-full bg-sage-green/80 shrink-0" />
      <span
        className={cn(
          "h-px flex-1",
          light
            ? "bg-gradient-to-l from-transparent via-sage-green/60 to-sage-green"
            : "bg-gradient-to-l from-transparent via-light-primary/50 to-light-primary/70"
        )}
      />
    </div>
  );
}

export function PageHeaderWreaths({
  priority = false,
  size = "inner",
  className,
}: {
  priority?: boolean;
  size?: "hero" | "inner";
  className?: string;
}) {
  const sizeClass =
    size === "hero"
      ? "w-28 h-28 md:w-64 md:h-64 lg:w-80 lg:h-80 opacity-80 md:opacity-95"
      : "hidden md:block w-48 h-48 lg:w-60 lg:h-60 opacity-80";

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className
      )}
      aria-hidden="true"
    >
      <div className={cn("absolute top-0 left-0", sizeClass)}>
        <div className="relative w-full h-full">
          <SmoothImage
            src="/images/hero_wreath_corner.webp"
            alt=""
            fill
            quality={75}
            loading={priority && size === "hero" ? "eager" : "lazy"}
            fetchPriority="low"
            sizes={
              size === "hero"
                ? "(max-width: 768px) 112px, (max-width: 1024px) 256px, 320px"
                : "(max-width: 1024px) 192px, 240px"
            }
            className="object-contain object-left-top"
          />
        </div>
      </div>

      <div className={cn("absolute top-0 right-0 -scale-x-100", sizeClass)}>
        <div className="relative w-full h-full">
          <SmoothImage
            src="/images/hero_wreath_corner.webp"
            alt=""
            fill
            quality={75}
            loading={priority && size === "hero" ? "eager" : "lazy"}
            fetchPriority="low"
            sizes={
              size === "hero"
                ? "(max-width: 768px) 112px, (max-width: 1024px) 256px, 320px"
                : "(max-width: 1024px) 192px, 240px"
            }
            className="object-contain object-left-top"
          />
        </div>
      </div>
    </div>
  );
}
