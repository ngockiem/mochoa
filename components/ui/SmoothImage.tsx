"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Session-level cache of loaded image variants to prevent re-fading already cached images
const loadedImageCache = new Set<string>();

function getCacheKey(src: ImageProps["src"], sizes?: string): string {
  const srcKey = typeof src === "string" ? src : "static";
  return `${srcKey}|${sizes ?? ""}`;
}

interface SmoothImageProps extends Omit<ImageProps, "onLoad"> {
  /** Skip initial fade-in when image is critical above the fold or handled by parent opacity */
  disableFade?: boolean;
  /** Optional callback fired when the image finishes loading */
  onImageLoad?: () => void;
}

export function SmoothImage({
  className,
  disableFade = false,
  priority,
  loading,
  decoding = "async",
  quality = 80,
  sizes,
  alt,
  src,
  onImageLoad,
  ...props
}: SmoothImageProps) {
  const cacheKey = getCacheKey(src, sizes);
  const [loaded, setLoaded] = useState(
    () => Boolean(disableFade) || loadedImageCache.has(cacheKey)
  );
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (disableFade || loadedImageCache.has(cacheKey)) {
      setLoaded(true);
      return;
    }
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      loadedImageCache.add(cacheKey);
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [cacheKey, disableFade]);

  const resolvedLoading = priority ? undefined : (loading ?? "lazy");

  return (
    <Image
      ref={imgRef}
      src={src}
      alt={alt}
      sizes={sizes}
      quality={quality}
      priority={priority}
      loading={resolvedLoading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onLoad={() => {
        loadedImageCache.add(cacheKey);
        setLoaded(true);
        onImageLoad?.();
      }}
      className={cn(
        !disableFade && "transition-opacity duration-500 ease-out",
        !disableFade && (loaded ? "opacity-100" : "opacity-0"),
        className
      )}
      {...props}
    />
  );
}
