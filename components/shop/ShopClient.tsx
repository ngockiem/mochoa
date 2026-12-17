"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  PRODUCTS,
  type ProductOccasion,
  type ProductStyle,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";
import {
  BotanicalDivider,
  PageHeaderWreaths,
} from "@/components/ui/BotanicalDivider";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { ProductCard } from "@/components/shop/ProductCard";

const OCCASION_TABS: Array<{ value: "Tất cả" | ProductOccasion; label: string }> = [
  { value: "Tất cả", label: "Tất cả dịp" },
  { value: "Sinh nhật", label: "Sinh nhật" },
  { value: "Kỷ niệm & Tình yêu", label: "Kỷ niệm & Tình yêu" },
  { value: "Chúc mừng", label: "Chúc mừng" },
  { value: "Khai trương", label: "Khai trương" },
  { value: "Chia buồn & Thăm hỏi", label: "Chia buồn & Thăm hỏi" },
];

const STYLE_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tất cả trang trí" },
  { value: "Bó hoa", label: "Bó hoa tươi" },
  { value: "Hộp hoa", label: "Hộp hoa lanh" },
  { value: "Giỏ hoa", label: "Giỏ hoa mây" },
  { value: "Bình gốm", label: "Bình hoa gốm" },
  { value: "Kệ / Vòng hoa", label: "Kệ & Vòng hoa" },
];

const PRICE_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tất cả mức giá" },
  { value: "under1m", label: "Dưới 1.000.000đ" },
  { value: "1m-1.5m", label: "1.000.000đ – 1.500.000đ" },
  { value: "over1.5m", label: "Trên 1.500.000đ" },
];

const SORT_OPTIONS: SelectOption[] = [
  { value: "featured", label: "Nổi bật nhất" },
  { value: "price-asc", label: "Giá: Thấp đến cao" },
  { value: "price-desc", label: "Giá: Cao đến thấp" },
];

const ASSURANCE_ITEMS = [
  {
    eyebrow: "01 · GIAO HỎA TỐC",
    title: "Giao tận tay trong 2 giờ",
    desc: "Phục vụ giao nhanh khu vực TP. Thủ Đức và các quận trung tâm TP.HCM theo đúng khung giờ bạn chọn.",
  },
  {
    eyebrow: "02 · THIỆP VIẾT TAY",
    title: "Miễn phí thiệp mỹ thuật",
    desc: "Mỗi đơn hoa đều đi kèm thiệp giấy cotton dập nổi được chép tay nắn nót theo lời chúc riêng của bạn.",
  },
  {
    eyebrow: "03 · CAM KẾT TƯƠI MỚI",
    title: "Gửi ảnh duyệt trước khi giao",
    desc: "Hoa Đà Lạt & hoa nhập khẩu tuyển chọn mỗi sáng; kèm gói dưỡng hoa để giữ độ tươi 4–6 ngày.",
  },
];

const ITEMS_PER_PAGE = 6;

export function ShopClient() {
  const { showToast } = useStore();
  const searchParams = useSearchParams();
  const initialOccasionParam = searchParams.get("dip") || "";
  const initialQueryParam = searchParams.get("q") || "";

  const matchedOccasion = OCCASION_TABS.find(
    (tab) => tab.value.toLowerCase() === initialOccasionParam.toLowerCase()
  );

  const [occasion, setOccasion] = useState<"Tất cả" | ProductOccasion>(
    matchedOccasion ? matchedOccasion.value : "Tất cả"
  );
  const [style, setStyle] = useState<string>("all");
  const [price, setPrice] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchTerm, setSearchTerm] = useState<string>(initialQueryParam);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const dip = searchParams.get("dip");
    if (dip) {
      const found = OCCASION_TABS.find(
        (t) => t.value.toLowerCase() === dip.toLowerCase()
      );
      if (found) setOccasion(found.value);
    }
    const q = searchParams.get("q");
    if (q !== null) {
      setSearchTerm(q);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (occasion !== "Tất cả" && p.occasion !== occasion) return false;
      if (style !== "all" && p.style !== (style as ProductStyle)) return false;
      if (price === "under1m" && p.price >= 1000000) return false;
      if (price === "1m-1.5m" && (p.price < 1000000 || p.price > 1500000)) {
        return false;
      }
      if (price === "over1.5m" && p.price <= 1500000) return false;
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.occasion.toLowerCase().includes(q) ||
          p.style.toLowerCase().includes(q) ||
          p.blooms.some((b) => b.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [occasion, style, price, sortBy, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const hasActiveFilter =
    occasion !== "Tất cả" ||
    style !== "all" ||
    price !== "all" ||
    searchTerm.trim() !== "";

  function resetAllFilters() {
    setOccasion("Tất cả");
    setStyle("all");
    setPrice("all");
    setSortBy("featured");
    setSearchTerm("");
    setPage(1);
  }

  return (
    <div className="w-full overflow-x-clip">
      {/* SECTION 02: SHOP EDITORIAL HEADER */}
      <section className="relative overflow-hidden bg-warm-ivory pt-section-sm pb-gutter-2xl border-b border-light-outline-variant/50">
        <PageHeaderWreaths priority />

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl text-center flex flex-col items-center">
          <nav
            aria-label="Đường dẫn"
            className="inline-flex items-center gap-gutter-sm mb-gutter-sm"
          >
            <Link
              href="/"
              className="font-label text-label-md text-light-on-surface-variant hover:text-charcoal transition-colors"
            >
              Trang chủ
            </Link>
            <span className="text-light-outline-variant">/</span>
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              Cửa hàng hoa
            </span>
          </nav>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-charcoal text-balance">
            Cửa hàng hoa MỘC HOA
          </h1>
          <BotanicalDivider />
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Đa dạng các dòng hoa cho các dịp đặc biệt
          </p>

          {/* Occasion Quick Pills */}
          <div
            className="flex flex-wrap items-center justify-center gap-gutter-sm mt-gutter-xl"
            role="group"
            aria-label="Chọn dịp tặng hoa"
          >
            {OCCASION_TABS.map((tab) => {
              const active = occasion === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    setOccasion(tab.value);
                    setPage(1);
                  }}
                  className={cn(
                    "px-gutter-md sm:px-gutter-lg py-2 sm:py-2.5 rounded-full font-label text-label-md sm:text-label-lg transition-colors cursor-pointer",
                    active
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-soft-white text-charcoal border border-light-outline-variant hover:border-light-primary"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: FILTER BAR & FULL CATALOG GRID */}
      <section
        id="catalog"
        className="bg-soft-white py-section-sm lg:py-section-md"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          {/* Interactive Filter & Sort Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-gutter-md pb-gutter-lg mb-gutter-xl border-b border-light-outline-variant/60">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <div className="flex items-center gap-gutter-sm w-full sm:w-auto">
                <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                  Trang trí:
                </span>
                <CustomSelect
                  value={style}
                  onChange={(v) => {
                    setStyle(v);
                    setPage(1);
                  }}
                  options={STYLE_OPTIONS}
                  ariaLabel="Chọn kiểu trang trí"
                  className="flex-1 sm:w-48"
                />
              </div>

              <div className="relative flex items-center w-full sm:w-60">
                <Search className="w-4 h-4 text-light-primary absolute left-3 pointer-events-none" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Tìm tên hoa..."
                  aria-label="Tìm kiếm theo tên hoa"
                  className="w-full pl-9 pr-8 py-2 rounded-sm bg-warm-ivory border border-light-outline-variant font-body text-body-sm text-charcoal placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setPage(1);
                    }}
                    aria-label="Xóa từ khóa"
                    className="absolute right-2 text-light-on-surface-variant hover:text-charcoal cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <div className="flex items-center gap-gutter-sm flex-1 sm:flex-none">
                <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                  Mức giá:
                </span>
                <CustomSelect
                  value={price}
                  onChange={(v) => {
                    setPrice(v);
                    setPage(1);
                  }}
                  options={PRICE_OPTIONS}
                  ariaLabel="Lọc theo mức giá"
                  className="flex-1 sm:w-48"
                />
              </div>

              <div className="flex items-center gap-gutter-sm flex-1 sm:flex-none">
                <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                  Sắp xếp:
                </span>
                <CustomSelect
                  value={sortBy}
                  onChange={(v) => {
                    setSortBy(v);
                    setPage(1);
                  }}
                  options={SORT_OPTIONS}
                  ariaLabel="Sắp xếp thiết kế"
                  className="flex-1 sm:w-44"
                />
              </div>

              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                {filtered.length === 0
                  ? "0 thiết kế"
                  : `Hiển thị ${startIdx + 1}–${Math.min(
                      startIdx + ITEMS_PER_PAGE,
                      filtered.length
                    )} / ${filtered.length} thiết kế`}
              </span>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Đặt lại
                </button>
              )}
            </div>
          </div>

          {/* Paginated Product Grid */}
          {pageItems.length === 0 ? (
            <div className="bg-warm-ivory border border-light-outline-variant/50 rounded-xs py-16 px-6 text-center space-y-4">
              <p className="font-headline text-headline-sm text-charcoal">
                Không tìm thấy thiết kế hoa phù hợp
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md mx-auto">
                Thử đổi dịp tặng, kiểu trang trí hoặc xóa từ khóa tìm kiếm để
                xem thêm các mẫu hoa tại MỘC HOA.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-gutter-xl py-3 rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Xem tất cả mẫu hoa
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
              {pageItems.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={safePage === 1 && index < 3}
                />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Phân trang cửa hàng hoa"
              className="flex items-center justify-center gap-gutter-sm mt-gutter-2xl"
            >
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 260, behavior: "smooth" });
                }}
                aria-label="Trang trước"
                className="inline-flex items-center gap-gutter-xs px-gutter-md h-10 rounded-sm border border-light-outline-variant bg-warm-ivory font-label text-label-md text-charcoal hover:border-light-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => {
                  const active = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => {
                        setPage(pageNum);
                        window.scrollTo({ top: 260, behavior: "smooth" });
                      }}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "w-10 h-10 rounded-sm font-label text-label-lg tabular-nums transition-colors cursor-pointer",
                        active
                          ? "bg-light-primary text-light-on-primary"
                          : "bg-warm-ivory text-charcoal border border-light-outline-variant hover:border-light-primary"
                      )}
                    >
                      {pageNum}
                    </button>
                  );
                }
              )}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 260, behavior: "smooth" });
                }}
                aria-label="Trang sau"
                className="inline-flex items-center gap-gutter-xs px-gutter-md h-10 rounded-sm border border-light-outline-variant bg-warm-ivory font-label text-label-md text-charcoal hover:border-light-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <span>Sau</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* SECTION 04: CUSTOM BOUQUET & COLOR PALETTE CONSULTATION */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant/50 py-section-sm lg:py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              ĐẶT PHỐI HOA RIÊNG
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Chưa tìm thấy tông màu bạn muốn?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Các florist tại MỘC HOA luôn sẵn sàng phối riêng theo bảng màu,
              loài hoa yêu thích và ngân sách của bạn — luôn kèm thiệp viết tay
              miễn phí và ảnh chụp bó hoa hoàn thiện trước khi giao.
            </p>
            <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
              <Link
                href="/ve-chung-toi#visit"
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg whitespace-nowrap transition-colors hover:bg-deep-olive"
              >
                Liên hệ tại cửa hàng
              </Link>
              <a
                href="https://zalo.me/0901234567"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  showToast("Đang kết nối Zalo tư vấn MỘC HOA (090 123 4567)...")
                }
                className="inline-flex items-center justify-center bg-transparent border border-light-primary text-light-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg whitespace-nowrap transition-colors hover:bg-light-primary hover:text-light-on-primary"
              >
                Nhắn Zalo
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  showToast("Đang mở Fanpage MỘC HOA Thủ Đức...")
                }
                className="inline-flex items-center justify-center bg-transparent border border-light-primary text-light-primary px-gutter-lg py-3.5 rounded-sm font-label text-label-lg whitespace-nowrap transition-colors hover:bg-light-primary hover:text-light-on-primary"
              >
                Nhắn Facebook
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            <div className="aspect-[3/4] overflow-hidden rounded-xs bg-light-surface-container relative">
              <SmoothImage
                src="/images/shop_custom_stem_bar.webp"
                alt="Quầy hoa tươi nhiều loại để khách tự chọn phối bó hoa riêng tại MỘC HOA Thủ Đức"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-xs bg-light-surface-container relative">
              <SmoothImage
                src="/images/shop_custom_wrapping_table.webp"
                alt="Các cành hoa tươi, giấy lanh và ruy băng lụa bày sẵn trên bàn gói hoa"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: DELIVERY & CARE ASSURANCE STRIP */}
      <section className="bg-soft-white py-section-sm">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {ASSURANCE_ITEMS.map((item) => (
            <div
              key={item.eyebrow}
              className="bg-warm-ivory border border-light-outline-variant/50 p-gutter-xl rounded-xs flex flex-col gap-gutter-xs"
            >
              <span className="font-label text-label-md text-light-primary uppercase tracking-widest tabular-nums">
                {item.eyebrow}
              </span>
              <h3 className="font-title text-title-lg text-charcoal">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
