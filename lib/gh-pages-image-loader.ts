import type { ImageLoaderProps } from "next/image";

/**
 * Custom image loader used only when exporting statically for GitHub Pages (`GITHUB_PAGES=true`).
 * Returns the local image path directly so static assets in `public/images/` load reliably
 * without requiring the Next.js runtime image optimizer server.
 */
export default function ghPagesImageLoader({
  src,
  width,
}: ImageLoaderProps): string {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  return `${src}?w=${width}`;
}
