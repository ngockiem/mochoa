"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sprout,
  Trash2,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/cua-hang", label: "Cửa hàng hoa" },
  { href: "/hoa-su-kien", label: "Hoa sự kiện" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateCartQty,
    removeCartItem,
    addToCart,
    isSearchOpen,
    openSearch,
    closeSearch,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        closeSearch();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeSearch, openSearch]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.occasion.toLowerCase().includes(q) ||
        p.style.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.blooms.some((b) => b.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    closeSearch();
    if (q) {
      router.push(`/cua-hang?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/cua-hang");
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-warm-ivory/95 backdrop-blur-sm border-b border-light-outline-variant/50 transition-colors">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl h-16 lg:h-20 flex items-center justify-between gap-gutter-md">
          {/* Brand Logo — Clean Botanical Mark + MỘC HOA */}
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm font-headline text-headline-sm lg:text-headline-md tracking-wider text-charcoal shrink-0 whitespace-nowrap"
            aria-label="MỘC HOA — Trang chủ"
          >
            <Sprout
              className="w-5 h-5 lg:w-6 lg:h-6 text-light-primary shrink-0"
              strokeWidth={1.6}
            />
            <span>MỘC HOA</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-gutter-xl"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-label text-label-lg pb-0.5 border-b transition-colors whitespace-nowrap",
                    active
                      ? "text-charcoal border-charcoal"
                      : "text-light-on-surface-variant border-transparent hover:text-charcoal hover:border-charcoal"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-gutter-sm lg:gap-gutter-md shrink-0">
            {/* Search Trigger (Desktop & Mobile) */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Tìm kiếm mẫu hoa"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full text-charcoal hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.8} />
            </button>

            {/* Cart Icon + Desktop Hover Mini-Cart Popover */}
            <div className="relative mini-cart-wrap">
              <Link
                href="/gio-hang"
                aria-label={`Giỏ hàng (${cartCount} sản phẩm)`}
                className="relative w-10 h-10 inline-flex items-center justify-center rounded-full text-charcoal hover:bg-light-surface-container transition-colors"
              >
                <ShoppingBag className="w-[20px] h-[20px]" strokeWidth={1.8} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-[10px] leading-none flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Desktop Hover Mini-Cart */}
              <div className="hidden lg:block mini-cart-popover absolute right-0 top-full pt-2 w-80 z-50">
                <div className="bg-soft-white border border-light-outline-variant rounded-sm shadow-lg p-gutter-md flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between pb-gutter-xs border-b border-light-outline-variant/50">
                    <span className="font-label text-label-md text-charcoal">
                      Giỏ hàng ({cartCount})
                    </span>
                    <Link
                      href="/gio-hang"
                      className="font-label text-label-sm text-light-primary hover:text-deep-olive"
                    >
                      Xem tất cả
                    </Link>
                  </div>

                  {cart.length === 0 ? (
                    <div className="py-6 text-center space-y-2">
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Giỏ hoa hiện đang trống.
                      </p>
                      <Link
                        href="/cua-hang"
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline"
                      >
                        Khám phá mẫu hoa
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="max-h-60 overflow-y-auto flex flex-col divide-y divide-light-outline-variant/40">
                        {cart.map((item) => (
                          <div
                            key={item.key}
                            className="py-gutter-xs flex items-center gap-gutter-sm"
                          >
                            <div className="relative w-12 h-14 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
                              <SmoothImage
                                src={item.img}
                                alt={item.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <Link
                                href={`/cua-hang/${item.slug}`}
                                className="block font-body text-body-sm text-charcoal font-medium truncate hover:text-light-primary"
                              >
                                {item.name}
                              </Link>
                              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                                {item.qty} × {formatVND(item.unitPrice)}
                              </p>
                              <div className="mt-1 flex items-center justify-between">
                                <div className="inline-flex items-center border border-light-outline-variant/70 rounded-xs bg-warm-ivory">
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(item.key, -1)}
                                    aria-label="Giảm số lượng"
                                    className="w-5 h-5 flex items-center justify-center text-charcoal hover:text-light-primary cursor-pointer"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-1.5 text-[11px] font-label tabular-nums">
                                    {item.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(item.key, 1)}
                                    aria-label="Tăng số lượng"
                                    className="w-5 h-5 flex items-center justify-center text-charcoal hover:text-light-primary cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeCartItem(item.key)}
                                  aria-label={`Xóa ${item.name}`}
                                  className="text-light-on-surface-variant hover:text-light-error cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-gutter-xs border-t border-light-outline-variant/50 flex items-center justify-between">
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Tạm tính
                        </span>
                        <span className="font-title text-title-md text-light-primary tabular-nums">
                          {formatVND(cartSubtotal)}
                        </span>
                      </div>
                      <Link
                        href="/gio-hang"
                        className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary py-2.5 rounded-sm font-label text-label-md hover:bg-deep-olive transition-colors"
                      >
                        Xem giỏ hàng & Thanh toán
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Desktop Primary CTA: Liên hệ */}
            <Link
              href="/ve-chung-toi#visit"
              className="hidden lg:inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors whitespace-nowrap"
            >
              Liên hệ
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 -mr-2 inline-flex items-center justify-center rounded-full text-charcoal hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Right-Slide Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-charcoal/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Menu di động"
              className="absolute right-0 top-0 bottom-0 w-[84vw] max-w-[340px] bg-soft-white border-l border-light-outline-variant shadow-2xl flex flex-col"
            >
              <div className="px-gutter-lg h-16 border-b border-light-outline-variant/60 flex items-center justify-between">
                <span className="inline-flex items-center gap-gutter-sm font-headline text-headline-sm tracking-wider text-charcoal">
                  <Sprout className="w-5 h-5 text-light-primary" strokeWidth={1.6} />
                  MỘC HOA
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-charcoal hover:bg-light-surface-container cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-gutter-md py-3 rounded-xs font-label text-label-lg transition-colors",
                        active
                          ? "bg-warm-ivory text-light-primary font-semibold border border-light-outline-variant/50"
                          : "text-charcoal hover:bg-warm-ivory/70"
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 text-light-primary/70" />
                    </Link>
                  );
                })}

                <Link
                  href="/gio-hang"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-gutter-md py-3 rounded-xs font-label text-label-lg transition-colors",
                    pathname === "/gio-hang"
                      ? "bg-warm-ivory text-light-primary font-semibold border border-light-outline-variant/50"
                      : "text-charcoal hover:bg-warm-ivory/70"
                  )}
                >
                  <span>Giỏ hàng & Thanh toán</span>
                  <span className="font-label text-label-sm tabular-nums bg-light-primary text-light-on-primary px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                </Link>
              </nav>

              <div className="p-gutter-lg border-t border-light-outline-variant/60 bg-warm-ivory flex flex-col gap-gutter-sm">
                <p className="font-body text-body-sm text-charcoal font-medium">
                  42 Võ Văn Ngân, Phường Thủ Đức, TP.HCM
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  08:00 – 20:30 hằng ngày · 028 3898 6688
                </p>
                <Link
                  href="/ve-chung-toi#visit"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-1 w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary py-2.5 rounded-sm font-label text-label-md hover:bg-deep-olive transition-colors"
                >
                  Liên hệ & Ghé tiệm
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Search Modal (Desktop & Mobile) */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeSearch}
              className="absolute inset-0 bg-charcoal/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Tìm kiếm hoa tại MỘC HOA"
              className="relative z-10 w-full max-w-xl bg-soft-white border border-light-outline-variant rounded-sm shadow-xl overflow-hidden"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-gutter-sm px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 bg-warm-ivory"
              >
                <Search className="w-5 h-5 text-light-primary shrink-0" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bó hoa Juliet, tulip, sen hồng, khai trương..."
                  className="flex-1 bg-transparent font-body text-body-md text-charcoal placeholder:text-light-outline focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="font-label text-label-sm text-light-on-surface-variant hover:text-charcoal px-2 py-1 cursor-pointer"
                  >
                    Xóa
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Đóng tìm kiếm"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-charcoal hover:bg-light-surface-container cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              <div className="max-h-[60vh] overflow-y-auto p-gutter-lg">
                <div className="flex items-center justify-between mb-gutter-md">
                  <p className="font-label text-label-md uppercase tracking-widest text-light-primary">
                    {searchQuery.trim()
                      ? `Kết quả phù hợp (${searchResults.length})`
                      : "Gợi ý được yêu thích"}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const q = searchQuery.trim();
                      closeSearch();
                      router.push(
                        q
                          ? `/cua-hang?q=${encodeURIComponent(q)}`
                          : "/cua-hang"
                      );
                    }}
                    className="font-label text-label-md text-light-primary border-b border-light-primary pb-0.5 hover:text-deep-olive cursor-pointer"
                  >
                    Xem tại Cửa hàng
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Không tìm thấy mẫu hoa khớp với “{searchQuery}”.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    {searchResults.slice(0, 6).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-gutter-sm p-2 rounded-xs border border-light-outline-variant/50 bg-warm-ivory/60 hover:border-light-primary transition-colors"
                      >
                        <Link
                          href={`/cua-hang/${product.slug}`}
                          onClick={closeSearch}
                          className="relative w-12 h-14 rounded-xs overflow-hidden bg-light-surface-container shrink-0"
                        >
                          <SmoothImage
                            src={product.img}
                            alt={product.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/cua-hang/${product.slug}`}
                            onClick={closeSearch}
                            className="block font-headline text-title-md text-charcoal truncate hover:text-light-primary"
                          >
                            {product.name}
                          </Link>
                          <p className="font-body text-body-sm text-light-primary tabular-nums">
                            {formatVND(product.price)}
                          </p>
                          <button
                            type="button"
                            onClick={() => addToCart(product, "Tiêu chuẩn", 1)}
                            className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                          >
                            + Thêm vào giỏ
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
