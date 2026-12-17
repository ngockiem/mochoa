"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Droplets,
  Heart,
  Minus,
  Plus,
} from "lucide-react";
import {
  SIZE_PRICE_DELTA,
  type Product,
  type ProductSize,
} from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { ProductCard } from "@/components/shop/ProductCard";

const SIZES: Array<{ size: ProductSize; note: string }> = [
  { size: "Tiêu chuẩn", note: "Cân đối, tinh tế" },
  { size: "Lớn", note: "+30% lượng hoa" },
  { size: "Đặc biệt", note: "Phiên bản ấn tượng" },
];

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const [size, setSize] = useState<ProductSize>("Tiêu chuẩn");
  const [qty, setQty] = useState(1);
  const [activeImgIdx, setActiveImgIdx] = useState<0 | 1>(0);

  const images = [
    { src: product.img, label: "Phiên bản tiêu chuẩn" },
    { src: product.hoverImg, label: product.hoverLabel },
  ];

  const unitPrice = product.price + SIZE_PRICE_DELTA[size];
  const isWished = wishlist.includes(product.id);

  function handleSelectSize(nextSize: ProductSize) {
    setSize(nextSize);
    setActiveImgIdx(nextSize === "Đặc biệt" ? 1 : 0);
  }

  function handleBuyNow() {
    addToCart(product, size, qty);
    router.push("/gio-hang");
  }

  return (
    <div className="w-full bg-soft-white py-gutter-xl lg:py-section-sm">
      <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Đường dẫn"
          className="inline-flex items-center gap-gutter-sm mb-gutter-xl"
        >
          <Link
            href="/cua-hang"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant hover:text-charcoal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Cửa hàng hoa
          </Link>
          <span className="text-light-outline-variant">/</span>
          <span className="font-label text-label-md text-light-primary truncate">
            {product.name}
          </span>
        </nav>

        {/* Main Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="relative aspect-[3/4] rounded-xs overflow-hidden bg-light-surface-container border border-light-outline-variant/50">
              {images.map((item, idx) => {
                const isActive = activeImgIdx === idx;
                return (
                  <div
                    key={item.src}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-400 ease-out",
                      isActive
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none"
                    )}
                  >
                    <div className="relative w-full h-full">
                      <SmoothImage
                        src={item.src}
                        alt={`${product.name} — ${item.label}`}
                        fill
                        priority={idx === 0}
                        loading={idx === 0 ? undefined : "eager"}
                        fetchPriority={idx === 0 ? "high" : "low"}
                        disableFade={idx > 0}
                        sizes="(max-width: 1024px) 92vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                );
              })}
              {product.badge && (
                <span className="absolute top-3 left-3 z-20 bg-soft-white/95 text-charcoal border border-light-outline-variant/50 px-2.5 py-1 rounded-xs font-label text-label-md">
                  {product.badge}
                </span>
              )}
              <span className="absolute bottom-3 left-3 z-20 bg-soft-white/92 text-light-primary px-3 py-1 rounded-xs font-label text-label-sm border border-light-outline-variant/50">
                {images[activeImgIdx].label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              {images.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveImgIdx(idx as 0 | 1)}
                  className={cn(
                    "flex items-center gap-gutter-sm p-2.5 rounded-xs border text-left transition-colors cursor-pointer",
                    activeImgIdx === idx
                      ? "bg-warm-ivory border-light-primary"
                      : "bg-soft-white border-light-outline-variant/60 hover:border-light-primary"
                  )}
                >
                  <div className="relative w-12 h-14 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
                    <SmoothImage
                      src={item.src}
                      alt={item.label}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-body text-body-sm text-charcoal leading-snug">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                {product.occasion} · {product.style}
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-charcoal mt-gutter-xs">
                {product.name}
              </h1>
              <p className="font-headline text-headline-md text-light-primary tabular-nums mt-gutter-sm">
                {formatVND(unitPrice)}
              </p>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {product.desc}
            </p>

            {/* Size Selector */}
            <div>
              <span className="font-label text-label-md text-charcoal block mb-gutter-sm">
                Chọn kích thước
              </span>
              <div className="grid grid-cols-3 gap-gutter-sm">
                {SIZES.map((item) => {
                  const active = size === item.size;
                  const delta = SIZE_PRICE_DELTA[item.size];
                  return (
                    <button
                      key={item.size}
                      type="button"
                      onClick={() => handleSelectSize(item.size)}
                      className={cn(
                        "p-3 rounded-sm border text-left transition-colors cursor-pointer",
                        active
                          ? "bg-light-primary text-light-on-primary border-light-primary"
                          : "bg-warm-ivory text-charcoal border-light-outline-variant hover:border-light-primary"
                      )}
                    >
                      <span className="block font-label text-label-lg">
                        {item.size}
                      </span>
                      <span
                        className={cn(
                          "block font-body text-body-sm mt-0.5 tabular-nums",
                          active
                            ? "text-warm-ivory/80"
                            : "text-light-on-surface-variant"
                        )}
                      >
                        {delta === 0 ? item.note : `+${formatVND(delta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <div className="inline-flex items-center border border-light-outline-variant rounded-sm bg-warm-ivory h-12">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Giảm số lượng"
                    className="w-10 h-full flex items-center justify-center text-charcoal hover:text-light-primary cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-label text-body-md tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Tăng số lượng"
                    className="w-10 h-full flex items-center justify-center text-charcoal hover:text-light-primary cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, size, qty)}
                  className="flex-1 min-w-[180px] h-12 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors cursor-pointer"
                >
                  Thêm vào giỏ hoa
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label="Lưu vào yêu thích"
                  className={cn(
                    "w-12 h-12 rounded-sm border flex items-center justify-center transition-colors cursor-pointer shrink-0",
                    isWished
                      ? "bg-dusty-rose/30 border-dusty-rose text-light-tertiary"
                      : "bg-warm-ivory border-light-outline-variant text-charcoal hover:border-light-primary"
                  )}
                >
                  <Heart
                    className={cn("w-5 h-5", isWished && "fill-current")}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 inline-flex items-center justify-center gap-gutter-xs bg-transparent border border-light-primary text-light-primary px-gutter-xl rounded-sm font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
              >
                <span>Đặt giao ngay & viết thiệp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Blooms List */}
            <div className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-charcoal">
                Thành phần hoa lá chính
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                {product.blooms.map((bloom) => (
                  <li
                    key={bloom}
                    className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant"
                  >
                    <Check className="w-4 h-4 text-light-primary shrink-0" />
                    <span>{bloom}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Care & Delivery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs p-gutter-md flex flex-col gap-gutter-xs">
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary uppercase tracking-widest">
                  <Droplets className="w-3.5 h-3.5" />
                  Chăm sóc hoa
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {product.careNote}
                </p>
              </div>
              <div className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs p-gutter-md flex flex-col gap-gutter-xs">
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary uppercase tracking-widest">
                  <Clock className="w-3.5 h-3.5" />
                  Giao hàng & Thiệp
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Miễn phí thiệp viết tay, gửi ảnh duyệt trước khi giao và giao
                  hỏa tốc trong 2 giờ tại TP.HCM.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-section-sm pt-section-sm border-t border-light-outline-variant/60">
            <div className="flex items-end justify-between gap-4 mb-gutter-xl">
              <div>
                <span className="font-label text-label-md text-light-primary uppercase tracking-widest block">
                  GỢI Ý TƯƠNG ĐỒNG
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal mt-1">
                  Có thể bạn cũng sẽ thích
                </h2>
              </div>
              <Link
                href="/cua-hang"
                className="font-label text-label-lg text-light-primary border-b border-light-primary pb-0.5 hover:text-deep-olive"
              >
                Xem tất cả
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
