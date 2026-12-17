"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart, openQuickView } = useStore();
  const isWished = wishlist.includes(product.id);
  const [shouldLoadHover, setShouldLoadHover] = useState(false);
  const [hoverLoaded, setHoverLoaded] = useState(false);

  return (
    <article
      onMouseEnter={() => setShouldLoadHover(true)}
      onFocus={() => setShouldLoadHover(true)}
      className="group bg-warm-ivory border border-light-outline-variant/50 rounded-xs overflow-hidden flex flex-col"
    >
      {/* Image Frame with Lazy-on-Intent Two-Image Smooth Cross-Fade */}
      <div className="aspect-[3/4] overflow-hidden relative bg-light-surface-container">
        <Link
          href={`/cua-hang/${product.slug}`}
          className="block relative w-full h-full"
          aria-label={product.name}
        >
          <div className="relative w-full h-full">
            <SmoothImage
              src={product.img}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
              className="object-cover card-img-base"
            />
          </div>
          {shouldLoadHover && (
            <div className="absolute inset-0">
              <div className="relative w-full h-full">
                <SmoothImage
                  src={product.hoverImg}
                  alt={`${product.name} — ${product.hoverLabel}`}
                  fill
                  loading="eager"
                  disableFade
                  onImageLoad={() => setHoverLoaded(true)}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className={cn(
                    "object-cover card-img-hover",
                    !hoverLoaded && "!opacity-0"
                  )}
                />
              </div>
            </div>
          )}
        </Link>

        {/* Top-left Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 z-10 bg-soft-white/95 text-charcoal px-2.5 py-1 rounded-xs font-label text-label-md border border-light-outline-variant/50">
            {product.badge}
          </span>
        )}

        {/* Bottom-left Hover Special Label */}
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 bg-soft-white/90 text-light-primary px-2.5 py-1 rounded-xs font-label text-label-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {product.hoverLabel}
        </span>

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={`Yêu thích ${product.name}`}
          className={cn(
            "absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer",
            isWished
              ? "bg-soft-white text-light-primary"
              : "bg-soft-white/90 text-charcoal hover:bg-soft-white"
          )}
        >
          <Heart className={cn("w-[18px] h-[18px]", isWished && "fill-current")} />
        </button>
      </div>

      {/* Card Body matching exact HTML template */}
      <div className="p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">
              {product.occasion}
            </span>
            <span className="font-label text-label-sm text-light-primary">
              {product.style}
            </span>
          </div>
          <h3 className="font-headline text-headline-sm text-charcoal mt-0.5">
            <Link
              href={`/cua-hang/${product.slug}`}
              className="hover:text-light-primary transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="font-body text-body-md text-light-primary tabular-nums mt-1">
            {formatVND(product.price)}
          </p>
        </div>

        <div className="pt-gutter-sm flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex-1 border border-light-outline-variant text-charcoal py-2 px-3 rounded-sm font-label text-label-md hover:border-light-primary transition-colors cursor-pointer"
          >
            Xem nhanh
          </button>
          <button
            type="button"
            onClick={() => addToCart(product, "Tiêu chuẩn", 1)}
            className="flex-1 bg-light-primary text-light-on-primary py-2 px-3 rounded-sm font-label text-label-md hover:bg-deep-olive transition-colors cursor-pointer"
          >
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </article>
  );
}
