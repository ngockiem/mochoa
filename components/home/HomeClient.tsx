"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import {
  EVENT_BENTO_ITEMS,
  HERO_SLIDES,
  JOURNAL_PHOTOS,
  OCCASIONS,
  PRODUCTS,
  TESTIMONIALS,
  type ProductOccasion,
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

const OCCASION_FILTERS: Array<"Tất cả" | ProductOccasion> = [
  "Tất cả",
  "Sinh nhật",
  "Kỷ niệm & Tình yêu",
  "Chúc mừng",
  "Khai trương",
  "Chia buồn & Thăm hỏi",
];

const PRICE_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tất cả mức giá" },
  { value: "under1m", label: "Dưới 1.000.000đ" },
  { value: "1m-1.5m", label: "1.000.000đ – 1.500.000đ" },
  { value: "over1.5m", label: "Trên 1.500.000đ" },
];

const DELIVERY_STEPS = [
  {
    num: "01",
    title: "Chọn bó hoa yêu thích",
    desc: "Lựa chọn thiết kế theo mùa hoặc đặt phối riêng theo tông màu.",
  },
  {
    num: "02",
    title: "Viết lời chúc cá nhân",
    desc: "Chúng tôi nắn nót chép tay lên giấy mỹ thuật dập nổi.",
  },
  {
    num: "03",
    title: "Chọn ngày và người nhận",
    desc: "Đặt lịch giao chính xác theo khung giờ mong muốn.",
  },
  {
    num: "04",
    title: "Chuẩn bị & trao tận tay",
    desc: "Gửi ảnh bó hoa hoàn thiện trước khi giao để bạn an tâm.",
  },
];

const FLOATING_PETALS = [
  "petal-float-slow top-20 left-[16%] w-10 h-10 bg-dusty-rose/40 blur-[2px] rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%]",
  "petal-float-med top-32 left-[28%] w-4 h-4 bg-dusty-rose/80 rotate-12 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%]",
  "petal-sway top-[45%] left-[12%] w-8 h-8 bg-sage-green/65 -rotate-45 rounded-tl-[80%] rounded-br-[80%] rounded-tr-[10%] rounded-bl-[10%]",
  "petal-float-med top-[54%] left-[23%] w-6 h-6 bg-dusty-rose/85 rotate-45 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%]",
  "petal-float-slow bottom-20 left-[14%] w-11 h-11 bg-sage-green/30 blur-[3px] -rotate-12 rounded-tl-[80%] rounded-br-[80%] rounded-tr-[10%] rounded-bl-[10%]",
  "petal-float-med top-24 right-[20%] w-7 h-7 bg-dusty-rose/80 -rotate-45 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%]",
  "petal-sway top-40 right-[29%] w-5 h-5 bg-sage-green/55 blur-[1px] rotate-45 rounded-tl-[80%] rounded-br-[80%] rounded-tr-[10%] rounded-bl-[10%]",
  "petal-float-slow top-[46%] right-[16%] w-10 h-10 bg-dusty-rose/35 blur-[2px] rotate-12 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%]",
  "petal-sway top-[58%] right-[25%] w-6 h-6 bg-deep-olive/55 -rotate-12 rounded-tl-[80%] rounded-br-[80%] rounded-tr-[10%] rounded-bl-[10%]",
  "petal-float-med bottom-20 right-[30%] w-4 h-4 bg-dusty-rose/75 rotate-12 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%]",
];

export function HomeClient() {
  const { openEventModal } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState<
    "Tất cả" | ProductOccasion
  >("Tất cả");
  const [priceRange, setPriceRange] = useState("all");

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedOccasion !== "Tất cả" && p.occasion !== selectedOccasion) {
        return false;
      }
      if (priceRange === "under1m" && p.price >= 1000000) return false;
      if (
        priceRange === "1m-1.5m" &&
        (p.price < 1000000 || p.price > 1500000)
      ) {
        return false;
      }
      if (priceRange === "over1.5m" && p.price <= 1500000) return false;
      return true;
    }).slice(0, 6);
  }, [selectedOccasion, priceRange]);

  function handleSelectOccasionFromBento(occ: ProductOccasion) {
    setSelectedOccasion(occ);
    const el = document.getElementById("bestsellers");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="w-full overflow-x-clip">
      {/* SECTION 02: HERO 3D SLIDER EXPERIENCE (Exact match to Desktop & Mobile templates) */}
      <section
        id="hero"
        aria-label="Hoa tươi nổi bật tại MỘC HOA"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden bg-warm-ivory pt-gutter-lg pb-gutter-2xl md:py-gutter-lg md:min-h-[700px] lg:h-[750px] flex flex-col md:flex-row items-center justify-center"
      >
        {/* Delicate L-Shaped Corner Floral Wreaths */}
        <PageHeaderWreaths priority size="hero" />

        {/* Floating Botanical Petals (Desktop depth accents) */}
        <div
          className="pointer-events-none select-none absolute inset-0 overflow-hidden hidden md:block"
          aria-hidden="true"
        >
          {FLOATING_PETALS.map((cls, idx) => (
            <span key={idx} className={cn("absolute block", cls)} />
          ))}
        </div>

        {/* Centerpiece Container */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-gutter-lg lg:px-gutter-2xl flex flex-col items-center justify-center text-center">
          {/* Top Eyebrow */}
          <div className="relative z-20 flex items-center gap-gutter-xs sm:gap-gutter-sm mb-gutter-xs pt-gutter-xs md:pt-0">
            <span className="w-5 sm:w-6 h-px bg-light-primary" />
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              TIỆM HOA TƯƠI · THỦ ĐỨC
            </span>
            <span className="w-5 sm:w-6 h-px bg-light-primary" />
          </div>

          {/* Massive Centered Full-Bloom Bouquet + Slow Light Sweep */}
          <Link
            href={`/cua-hang/${currentSlide.productSlug}`}
            aria-label={`Xem chi tiết ${currentSlide.title}`}
            className="group relative h-[300px] sm:h-[460px] md:h-[540px] lg:h-[630px] w-full flex items-center justify-center overflow-visible"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[460px] sm:h-[460px] md:w-[540px] md:h-[540px] lg:w-[640px] lg:h-[640px] transition-transform duration-1000 ease-in-out group-hover:scale-105 overflow-hidden">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <motion.div
                    key={slide.id}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 0.97,
                    }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0",
                      isActive ? "z-10" : "z-0 pointer-events-none"
                    )}
                  >
                    <div className="relative w-full h-full">
                      <SmoothImage
                        src={slide.img}
                        alt={slide.title}
                        fill
                        priority={idx === 0}
                        loading={idx === 0 ? undefined : "eager"}
                        fetchPriority={idx === 0 ? "high" : "low"}
                        quality={85}
                        disableFade
                        sizes="(max-width: 640px) 300px, (max-width: 1024px) 540px, 640px"
                        className="object-contain"
                      />
                    </div>
                  </motion.div>
                );
              })}

              {/* Slow Light Sweep */}
              <div
                aria-hidden="true"
                className="hero-light-sweep pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-soft-white/50 to-transparent"
              />
            </div>
          </Link>

          {/* MOBILE-ONLY Horizontal 3-Thumb Switcher + Centered Title & Full-Width CTAs */}
          <div className="md:hidden w-full flex flex-col gap-gutter-md mt-gutter-sm">
            <div className="flex items-center justify-center gap-gutter-md py-1">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className="flex flex-col items-center gap-1 px-2 py-1 rounded-xs cursor-pointer"
                  >
                    <div className="relative w-11 h-11">
                      <SmoothImage
                        src={slide.img}
                        alt={slide.shortTitle}
                        fill
                        loading="eager"
                        quality={70}
                        sizes="48px"
                        className={cn(
                          "object-contain transition-opacity duration-300",
                          active ? "opacity-100" : "opacity-55"
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        "font-label text-label-sm",
                        active
                          ? "text-charcoal font-semibold"
                          : "text-light-on-surface-variant"
                      )}
                    >
                      {slide.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-gutter-sm text-center">
              <h1 className="font-headline text-display-xl-mobile text-charcoal text-balance">
                {currentSlide.title}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty min-h-[44px]">
                {currentSlide.desc}
              </p>
              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <a
                  href="#bestsellers"
                  className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary py-3.5 rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors"
                >
                  Khám phá bộ sưu tập
                </a>
                <button
                  type="button"
                  onClick={() => openEventModal("Tư vấn đặt hoa theo yêu cầu")}
                  className="w-full inline-flex items-center justify-center bg-transparent text-charcoal border border-light-primary py-3.5 rounded-sm font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Đặt hoa theo yêu cầu
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP Bottom-Left Flower Name & Occasion Suitability */}
        <div className="hidden md:flex absolute bottom-10 left-8 lg:left-12 z-20 w-1/2 max-w-xl text-left flex-col justify-end gap-gutter-xs pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="font-headline text-display-lg text-charcoal line-clamp-1">
                {currentSlide.title}
              </h1>
              <p className="font-body text-body-md text-charcoal/85 text-pretty line-clamp-2 mt-gutter-xs">
                {currentSlide.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DESKTOP Bottom-Right Compact Borderless Vertical Bouquet Switcher */}
        <div className="hidden md:flex flex-col gap-gutter-xs absolute bottom-20 right-8 lg:right-12 z-20 w-24">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className="group flex flex-col items-center gap-1 p-1 text-center cursor-pointer"
              >
                <div className="relative w-12 h-12">
                  <SmoothImage
                    src={slide.img}
                    alt={slide.title}
                    fill
                    loading="eager"
                    quality={70}
                    sizes="48px"
                    className={cn(
                      "object-contain transition-opacity duration-300",
                      active
                        ? "opacity-100"
                        : "opacity-60 group-hover:opacity-90"
                    )}
                  />
                </div>
                <span
                  className={cn(
                    "font-label text-label-sm transition-colors",
                    active
                      ? "text-charcoal font-semibold"
                      : "text-charcoal/70 group-hover:text-charcoal"
                  )}
                >
                  {slide.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* EDITORIAL MARQUEE (Light bg-soft-white matching template) */}
      <div className="border-y border-light-outline-variant/60 bg-soft-white py-gutter-sm sm:py-gutter-md overflow-hidden">
        <div className="animate-marquee flex items-center gap-gutter-2xl whitespace-nowrap text-light-primary">
          <span className="font-label text-label-md tracking-widest uppercase">
            FLOWERS FOR EVERY MOMENT · MADE WITH LOVE · HOA TƯƠI TUYỂN CHỌN MỖI
            SÁNG · GIAO NHANH TRONG 2 GIỜ · THIỆP VIẾT TAY CÁ NHÂN HÓA
          </span>
          <span className="font-label text-label-md tracking-widest uppercase">
            FLOWERS FOR EVERY MOMENT · MADE WITH LOVE · HOA TƯƠI TUYỂN CHỌN MỖI
            SÁNG · GIAO NHANH TRONG 2 GIỜ · THIỆP VIẾT TAY CÁ NHÂN HÓA
          </span>
        </div>
      </div>

      {/* SECTION 03: SHOP BY OCCASION (Exact Flush 12-Col x 2-Row Bento) */}
      <section
        id="occasions"
        className="scroll-mt-20 max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl py-section-sm lg:py-section-md"
      >
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl lg:mb-gutter-2xl flex flex-col items-center">
          <span className="font-label text-label-md text-light-primary uppercase tracking-widest block mb-gutter-sm">
            DỊP ĐẶC BIỆT
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
            Một bó hoa cho mỗi khoảnh khắc
          </h2>
          <BotanicalDivider />
          <p className="font-body text-body-md text-light-on-surface-variant max-w-lg text-pretty">
            Chọn dịp bạn muốn gửi gắm tâm tình hoặc ghé{" "}
            <Link
              href="/cua-hang"
              className="font-label text-label-md text-light-primary border-b border-light-primary pb-0.5 hover:text-deep-olive transition-colors"
            >
              Cửa hàng hoa MỘC HOA
            </Link>{" "}
            để xem toàn bộ thiết kế theo từng dịp.
          </p>
        </div>

        {/* Flush 12-Col x 2-Row Bento Grid (Desktop) & 2-Col Bento (Mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-12 md:auto-rows-[250px] lg:auto-rows-[275px] gap-gutter-md">
          {OCCASIONS.map((occ, idx) => {
            const layoutClass =
              idx === 0
                ? "col-span-2 aspect-[16/10] md:col-span-5 md:row-span-2 md:aspect-auto"
                : idx === 1
                  ? "col-span-1 aspect-[3/4] md:col-span-4 md:row-span-1 md:aspect-auto"
                  : idx === 2
                    ? "col-span-1 aspect-[3/4] md:col-span-3 md:row-span-1 md:aspect-auto"
                    : idx === 3
                      ? "col-span-1 aspect-[3/4] md:col-span-3 md:row-span-1 md:aspect-auto"
                      : "col-span-1 aspect-[3/4] md:col-span-4 md:row-span-1 md:aspect-auto";

            return (
              <button
                key={occ.num}
                type="button"
                onClick={() => handleSelectOccasionFromBento(occ.title)}
                className={cn(
                  "group relative overflow-hidden rounded-xs text-left bg-light-surface-container cursor-pointer",
                  layoutClass
                )}
              >
                <div className="relative w-full h-full">
                  <SmoothImage
                    src={occ.img}
                    alt={occ.alt}
                    fill
                    sizes={
                      idx === 0
                        ? "(max-width: 768px) 95vw, 42vw"
                        : "(max-width: 768px) 48vw, 30vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Frosted Bottom Caption Card (~22–28% height so floral subject is unobstructed) */}
                <div
                  className={cn(
                    "absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 rounded-xs bg-soft-white/92 backdrop-blur-md border border-light-outline-variant/50 flex items-center justify-between gap-gutter-xs transition-colors group-hover:bg-soft-white",
                    idx === 0
                      ? "p-gutter-sm sm:p-gutter-md"
                      : "px-3 py-2 sm:px-gutter-md sm:py-gutter-sm"
                  )}
                >
                  <div className="min-w-0">
                    <span className="font-label text-[10px] sm:text-label-sm text-light-primary uppercase tracking-wider sm:tracking-widest block truncate">
                      {occ.num} · {occ.subtitle}
                    </span>
                    <h3
                      className={cn(
                        "font-headline text-charcoal leading-tight",
                        idx === 0
                          ? "text-headline-sm md:text-headline-md"
                          : "text-title-md sm:text-title-lg"
                      )}
                    >
                      {occ.title}
                    </h3>
                  </div>
                  {idx === 0 ? (
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  ) : (
                    <ArrowRight className="hidden sm:block w-4 h-4 text-light-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 04: BESTSELLING FLOWERS */}
      <section
        id="bestsellers"
        className="scroll-mt-20 bg-soft-white border-y border-light-outline-variant/50 py-section-sm lg:py-section-md"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl flex flex-col items-center">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest block mb-gutter-sm">
              CỬA HÀNG HOA
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal">
              Được yêu thích nhất
            </h2>
            <BotanicalDivider />
            <p className="font-body text-body-md text-light-on-surface-variant">
              Những thiết kế hoa được lựa chọn nhiều nhất tại MỘC HOA.
            </p>
            <Link
              href="/cua-hang"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary border-b border-light-primary pb-0.5 hover:text-deep-olive mt-gutter-md transition-colors"
            >
              <span>Xem tất cả sản phẩm</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-xl mb-gutter-xl border-b border-light-outline-variant/50">
            <div
              role="tablist"
              aria-label="Lọc theo dịp"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {OCCASION_FILTERS.map((occ) => {
                const active = selectedOccasion === occ;
                return (
                  <button
                    key={occ}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedOccasion(occ)}
                    className={cn(
                      "px-gutter-md py-2 rounded-full font-label text-label-md transition-colors cursor-pointer",
                      active
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-warm-ivory text-charcoal border border-light-outline-variant hover:border-light-primary"
                    )}
                  >
                    {occ}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-gutter-sm w-full sm:w-auto">
              <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                Mức giá:
              </span>
              <CustomSelect
                value={priceRange}
                onChange={setPriceRange}
                options={PRICE_OPTIONS}
                ariaLabel="Lọc theo mức giá"
                className="flex-1 sm:w-52"
              />
            </div>
          </div>

          {/* 6 Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-warm-ivory border border-light-outline-variant/50 rounded-xs p-gutter-2xl text-center space-y-3">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Chưa có thiết kế khớp bộ lọc hiện tại.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedOccasion("Tất cả");
                  setPriceRange("all");
                }}
                className="inline-flex items-center justify-center border border-light-primary text-light-primary px-gutter-lg py-2 rounded-sm font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 05: EDITORIAL BRAND STORY */}
      <section
        id="story"
        className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl py-section-sm lg:py-section-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-xs bg-light-surface-container relative">
              <SmoothImage
                src="/images/story_team_wrapping_v2.webp"
                alt="Hai bạn nữ nhân viên trẻ tuổi của tiệm hoa MỘC HOA đang vui vẻ cùng nhau gói bó hoa tại quầy gỗ"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-gutter-xl flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              THE ART OF FLOWERS
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Không chỉ là hoa. Đó là cảm xúc được sắp đặt.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Từ những cành hoa được tuyển chọn mỗi ngày đến từng chi tiết nhỏ
              trong cách gói ghém, chúng tôi mong muốn mỗi thiết kế đều mang
              theo một câu chuyện riêng.
            </p>

            <div className="grid grid-cols-2 gap-gutter-lg py-gutter-md border-y border-light-outline-variant/60">
              <div>
                <p className="font-headline text-headline-md text-charcoal">
                  100%
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Hoa tươi Đà Lạt & nhập khẩu tuyển chọn mỗi sáng
                </p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-charcoal">
                  2 Giờ
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Giao hoa tận tay nội thành cùng thiệp viết tay
                </p>
              </div>
            </div>

            <div className="pt-gutter-sm">
              <Link
                href="/ve-chung-toi"
                className="inline-flex items-center justify-center bg-transparent text-charcoal border border-light-primary px-gutter-xl py-3.5 rounded-sm font-label text-label-lg transition-colors hover:bg-light-primary hover:text-light-on-primary"
              >
                Khám phá câu chuyện của chúng tôi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: PERSONALIZED FLOWER DELIVERY */}
      <section
        id="personalized"
        className="bg-light-surface-container-low border-y border-light-outline-variant/50 py-section-sm lg:py-section-md"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              DỊCH VỤ THIỆP VIẾT TAY
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Gửi hoa, gửi cả những điều chưa nói.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-sm">
              {DELIVERY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-soft-white p-gutter-lg rounded-xs border border-light-outline-variant/50"
                >
                  <span className="font-label text-label-md text-light-primary uppercase tracking-widest tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-title text-title-md text-charcoal mt-gutter-xs">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-gutter-sm">
              <Link
                href="/gio-hang"
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3.5 rounded-sm font-label text-label-lg transition-colors hover:bg-deep-olive"
              >
                Tạo món quà của riêng bạn
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xs bg-light-surface-container relative">
              <SmoothImage
                src="/images/gift_card_bouquet.webp"
                alt="Bó hoa kem tươi kèm thiệp viết tay và ruy băng lụa"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
            </div>

            {/* Handwritten Card Preview */}
            <div className="mt-gutter-lg bg-soft-white border border-light-outline-variant p-gutter-xl rounded-xs">
              <div className="flex items-center justify-between mb-gutter-sm">
                <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                  MẪU THIỆP VIẾT TAY
                </span>
                <span
                  className="w-6 h-6 rounded-full bg-dusty-rose/50 inline-block"
                  aria-hidden="true"
                />
              </div>
              <p className="font-handwriting text-[24px] sm:text-[28px] leading-relaxed text-charcoal">
                “Gửi bạn một ngày thật nhiều niềm vui. Mong mọi điều tốt đẹp
                luôn ở bên bạn.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: EVENT FLOWERS & DECORATION */}
      <section
        id="events"
        className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl py-section-sm lg:py-section-lg"
      >
        <div className="text-center max-w-2xl mx-auto mb-gutter-2xl flex flex-col items-center">
          <span className="font-label text-label-md text-light-primary uppercase tracking-widest block mb-gutter-sm">
            PORTFOLIO SỰ KIỆN & KHÔNG GIAN
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
            Không gian đẹp hơn khi có hoa.
          </h2>
          <BotanicalDivider />
          <p className="font-body text-body-md text-light-on-surface-variant max-w-xl text-pretty">
            Đội ngũ thiết kế của MỘC HOA đồng hành kiến tạo không gian hoa nghệ
            thuật cho tiệc cưới, sự kiện thương hiệu và không gian thương mại.
          </p>
          <Link
            href="/hoa-su-kien"
            className="mt-gutter-md inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3 rounded-sm font-label text-label-lg transition-colors hover:bg-deep-olive"
          >
            Khám phá dịch vụ hoa sự kiện
          </Link>
        </div>

        {/* 3-Row x 4-Column Bento Grid of Vietnamese Floral Events */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] lg:auto-rows-[195px] gap-gutter-md mb-gutter-2xl">
          {EVENT_BENTO_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                "overflow-hidden rounded-xs bg-light-surface-container relative group",
                item.span
              )}
            >
              <div className="relative w-full h-full">
                <SmoothImage
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes={
                    item.span.includes("col-span-2")
                      ? "(max-width: 768px) 95vw, 50vw"
                      : "(max-width: 768px) 48vw, 25vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Static Decorative Strip */}
        <div className="border-y border-light-outline-variant/60 bg-soft-white/80 py-gutter-sm px-gutter-md text-center overflow-hidden">
          <p className="font-label text-label-md text-light-primary uppercase tracking-widest">
            HOA CƯỚI & GIA TIÊN · SỰ KIỆN DOANH NGHIỆP · KHAI TRƯƠNG · TIỆC
            RIÊNG · KHÔNG GIAN THƯƠNG MẠI
          </p>
        </div>
      </section>

      {/* SECTION 08: SEASONAL COLLECTION */}
      <section
        id="seasonal"
        className="bg-charcoal text-warm-ivory py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden rounded-xs bg-light-surface-container relative">
              <SmoothImage
                src="/images/seasonal_collection.webp"
                alt="Bộ sưu tập hoa theo mùa Thu Đông với sắc kem và hồng phai"
                fill
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-sage-green uppercase tracking-widest">
              SEASONAL EDITION · THU ĐÔNG
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-soft-white text-balance">
              Vẻ đẹp của mùa này
            </h2>
            <p className="font-body text-body-lg text-warm-ivory/80 text-pretty">
              Sự kết hợp giữa hoa hellebore màu kem sữa, cỏ lau khô, scabiosa
              hồng tro và lá ô liu — tôn vinh vẻ đẹp tĩnh lặng của những ngày
              giao mùa.
            </p>
            <div className="pt-gutter-sm">
              <Link
                href="/hoa-su-kien#seasonal"
                className="inline-flex items-center justify-center bg-warm-ivory text-charcoal px-gutter-xl py-3.5 rounded-sm font-label text-label-lg hover:bg-sage-green transition-colors"
              >
                Khám phá bộ sưu tập mùa này
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: CUSTOMER TESTIMONIALS */}
      <section className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl py-section-sm lg:py-section-md">
        <div className="text-center max-w-2xl mx-auto mb-gutter-2xl">
          <span className="font-label text-label-md text-light-primary uppercase tracking-widest block mb-gutter-sm">
            CẢM NHẬN KHÁCH HÀNG
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal">
            Cảm nhận từ khách hàng
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-soft-white border border-light-outline-variant/60 p-gutter-xl rounded-xs flex flex-col justify-between gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <div
                  className="flex items-center gap-0.5 text-light-primary"
                  aria-label="5 trên 5 sao"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-current"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="font-body text-body-md text-charcoal text-pretty">
                  {item.quote}
                </p>
              </div>
              <footer className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant/50">
                <div>
                  <p className="font-title text-title-md text-charcoal">
                    {item.author}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.context}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 10: INSTAGRAM / FLORAL JOURNAL */}
      <section className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl pb-section-md lg:pb-section-lg">
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl flex flex-col items-center">
          <span className="font-label text-label-md text-light-primary uppercase tracking-widest block mb-gutter-sm">
            @MOCHOA.THUDUC
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal">
            Một chút cảm hứng mỗi ngày
          </h2>
          <BotanicalDivider />
          <Link
            href="/ve-chung-toi#visit"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary border-b border-light-primary pb-0.5 hover:text-deep-olive transition-colors"
          >
            <span>Theo dõi chúng tôi</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:h-[480px]">
          <div className="lg:col-span-4 aspect-[3/4] lg:aspect-auto lg:h-full min-h-0 overflow-hidden rounded-xs bg-light-surface-container relative">
            <SmoothImage
              src={JOURNAL_PHOTOS.featured.img}
              alt={JOURNAL_PHOTOS.featured.alt}
              fill
              sizes="(max-width: 1024px) 92vw, 32vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-gutter-md lg:h-full min-h-0">
            {JOURNAL_PHOTOS.col2.map((photo, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] lg:aspect-auto min-h-0 overflow-hidden rounded-xs bg-light-surface-container relative"
              >
                <SmoothImage
                  src={photo.img}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 46vw, 32vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-gutter-md lg:h-full min-h-0">
            {JOURNAL_PHOTOS.col3.map((photo, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] lg:aspect-auto min-h-0 overflow-hidden rounded-xs bg-light-surface-container relative"
              >
                <SmoothImage
                  src={photo.img}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 46vw, 32vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
