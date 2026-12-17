"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import {
  EVENT_BENTO_ITEMS,
  EVENT_FAQS,
  EVENT_SERVICES,
  SEASONS,
  type SeasonInfo,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";
import {
  BotanicalDivider,
  PageHeaderWreaths,
} from "@/components/ui/BotanicalDivider";

type ServiceFilter = "all" | "wedding" | "corporate" | "private";

const SERVICE_TABS: Array<{ key: ServiceFilter; label: string }> = [
  { key: "all", label: "Tất cả dịch vụ" },
  { key: "wedding", label: "Tiệc cưới & Gia tiên" },
  { key: "corporate", label: "Doanh nghiệp & Khai trương" },
  { key: "private", label: "Tiệc riêng & Không gian" },
];

const PORTFOLIO_LABELS = [
  "Tiệc cưới sân vườn · Thảo Điền, TP. Thủ Đức",
  "Lễ gia tiên · Linh Chiểu",
  "Khai trương showroom",
  "Tiệc tối thân mật · Phú Mỹ Hưng",
  "Ra mắt thương hiệu · Q.1",
  "Hoa cầm tay cô dâu",
  "Lễ tốt nghiệp · Làng Đại học Thủ Đức",
];

const COLLAB_STEPS = [
  {
    eyebrow: "01 · KHẢO SÁT",
    title: "Trao đổi & Khảo sát",
    desc: "Lắng nghe mong muốn, ánh sáng không gian và ngân sách dự kiến của bạn.",
  },
  {
    eyebrow: "02 · THIẾT KẾ",
    title: "Bảng màu & Phác thảo",
    desc: "Gửi moodboard loài hoa theo mùa, phối cảnh cổng/bàn tiệc và báo giá chi tiết.",
  },
  {
    eyebrow: "03 · CHUẨN BỊ",
    title: "Tuyển hoa & Thi công",
    desc: "Hoa Đà Lạt và hoa nhập khẩu được dưỡng thủy 24 giờ trước khi đội ngũ thi công tại chỗ.",
  },
  {
    eyebrow: "04 · BÀN GIAO",
    title: "Hoàn thiện đúng giờ",
    desc: "Kiểm tra từng góc ảnh, dọn dẹp sạch sẽ và thu dọn sau khi sự kiện khép lại.",
  },
];

export function EventsClient() {
  const { openEventModal } = useStore();
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>("all");
  const [activeSeasonKey, setActiveSeasonKey] =
    useState<SeasonInfo["key"]>("winter");
  const [preloadSeasons, setPreloadSeasons] = useState(false);
  const seasonalSectionRef = useRef<HTMLElement | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(EVENT_FAQS[0].id);

  useEffect(() => {
    const el = seasonalSectionRef.current;
    if (!el || preloadSeasons) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPreloadSeasons(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [preloadSeasons]);

  const visibleServices =
    serviceFilter === "all"
      ? EVENT_SERVICES
      : EVENT_SERVICES.filter((s) => s.category === serviceFilter);

  const activeSeason =
    SEASONS.find((s) => s.key === activeSeasonKey) || SEASONS[3];

  return (
    <div className="w-full overflow-x-clip">
      {/* SECTION 02: EVENTS EDITORIAL HEADER */}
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
              Hoa sự kiện
            </span>
          </nav>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-charcoal text-balance">
            Dịch vụ trang trí hoa sự kiện
          </h1>
          <BotanicalDivider />
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Thiết kế và thi công hoa tươi cho các dịp đặc biệt
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md mt-gutter-xl">
            <button
              type="button"
              onClick={() => openEventModal("Tư vấn trang trí sự kiện")}
              className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3.5 rounded-sm font-label text-label-lg transition-colors hover:bg-deep-olive cursor-pointer"
            >
              Trao đổi về sự kiện của bạn
            </button>
            <a
              href="#seasonal"
              className="inline-flex items-center justify-center bg-transparent border border-light-primary text-light-primary px-gutter-xl py-3.5 rounded-sm font-label text-label-lg transition-colors hover:bg-light-primary hover:text-light-on-primary"
            >
              Khám phá mùa hoa
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 03: EVENT DECORATION SERVICES */}
      <section
        id="services"
        className="bg-soft-white py-section-sm lg:py-section-md"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          <div className="flex flex-col gap-gutter-xl pb-gutter-lg mb-gutter-xl border-b border-light-outline-variant/60">
            <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                DỊCH VỤ CHUYÊN BIỆT
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                Gói trang trí theo từng không gian
              </h2>
              <BotanicalDivider />
            </div>

            {/* Category Filter Pills (Left-Aligned Below Title matching template) */}
            <div
              className="flex flex-wrap items-center justify-start gap-gutter-sm"
              role="tablist"
              aria-label="Lọc dịch vụ sự kiện"
            >
              {SERVICE_TABS.map((tab) => {
                const active = serviceFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setServiceFilter(tab.key)}
                    className={cn(
                      "px-gutter-md py-2 rounded-full font-label text-label-md transition-colors cursor-pointer",
                      active
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-warm-ivory text-charcoal border border-light-outline-variant hover:border-light-primary"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            {visibleServices.map((pkg, idx) => (
              <article
                key={pkg.id}
                className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs overflow-hidden flex flex-col h-full"
              >
                <div className="aspect-[4/3] overflow-hidden bg-light-surface-container relative">
                  <SmoothImage
                    src={pkg.img}
                    alt={pkg.alt}
                    fill
                    priority={serviceFilter === "all" && idx < 2}
                    sizes="(max-width: 1024px) 94vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>

                <div className="p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg flex-1">
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                      {pkg.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-sm sm:text-headline-md text-charcoal">
                      {pkg.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {pkg.desc}
                    </p>
                    <ul className="flex flex-col gap-gutter-xs pt-gutter-xs font-body text-body-sm text-charcoal">
                      {pkg.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-gutter-sm"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-light-primary shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-gutter-md border-t border-light-outline-variant/50 flex flex-col items-start gap-gutter-md">
                    <div>
                      <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                        Ngân sách tham khảo
                      </span>
                      <p className="font-title text-title-md text-light-primary tabular-nums mt-gutter-xs">
                        {pkg.priceFrom}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEventModal(pkg.title)}
                      className="bg-light-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm font-label text-label-md hover:bg-deep-olive transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Nhận báo giá
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: PORTFOLIO BENTO GRID */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant/50 py-section-sm lg:py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          <div className="text-center max-w-2xl mx-auto mb-gutter-2xl flex flex-col items-center gap-gutter-xs">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              PORTFOLIO SỰ KIỆN
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Những không gian đã cùng kiến tạo
            </h2>
            <BotanicalDivider />
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Từ lễ cưới sân vườn xanh mát tại Thảo Điền đến lễ gia tiên ấm cúng
              ở Thủ Đức và các buổi ra mắt thương hiệu tại trung tâm TP.HCM.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] lg:auto-rows-[200px] gap-gutter-md">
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
                <span
                  className={cn(
                    "absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 max-w-[calc(100%-20px)] truncate bg-soft-white/95 text-charcoal border border-light-outline-variant/50 rounded-xs font-label",
                    idx === 0
                      ? "px-3 py-1 text-label-sm sm:text-label-md"
                      : "px-2.5 py-1 text-label-sm"
                  )}
                >
                  {PORTFOLIO_LABELS[idx] || item.alt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: 4-STEP COLLABORATION PROCESS */}
      <section className="bg-soft-white py-section-sm">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              QUY TRÌNH ĐỒNG HÀNH
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Từ ý tưởng đến ngày sự kiện
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-xl">
              Nhận đặt lịch trang trí sự kiện trước tối thiểu 7–14 ngày (hoặc 3
              ngày với tiệc quy mô nhỏ).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {COLLAB_STEPS.map((step) => (
              <div
                key={step.eyebrow}
                className="bg-warm-ivory border border-light-outline-variant/50 p-gutter-xl rounded-xs flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-md text-light-primary uppercase tracking-widest tabular-nums">
                  {step.eyebrow}
                </span>
                <h3 className="font-title text-title-md text-charcoal">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: SEASONAL FLOWERS (#seasonal) */}
      <section
        id="seasonal"
        ref={seasonalSectionRef}
        className="scroll-mt-24 bg-charcoal text-warm-ivory py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl flex flex-col gap-gutter-2xl">
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl text-left">
              <span className="font-label text-label-md text-sage-green uppercase tracking-widest">
                MÙA HOA TẠI MỘC HOA
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-soft-white text-balance">
                Nhịp điệu bốn mùa hoa
              </h2>
              <p className="font-body text-body-md text-warm-ivory/75 text-pretty">
                Mỗi mùa mang đến những loài hoa nở rộ nhất về sắc hương và độ
                bền, giúp không gian sự kiện hòa hợp tự nhiên với thời tiết
                trong năm.
              </p>
            </div>

            <div
              className="w-full grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm"
              role="tablist"
              aria-label="Chọn mùa hoa trong năm"
            >
              {SEASONS.map((s) => {
                const active = s.key === activeSeasonKey;
                return (
                  <button
                    key={s.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onMouseEnter={() => setPreloadSeasons(true)}
                    onFocus={() => setPreloadSeasons(true)}
                    onClick={() => {
                      setPreloadSeasons(true);
                      setActiveSeasonKey(s.key);
                    }}
                    className={cn(
                      "w-full text-center px-gutter-md sm:px-gutter-lg py-2.5 rounded-full font-label text-label-md border transition-colors cursor-pointer",
                      active
                        ? "bg-warm-ivory text-charcoal border-warm-ivory"
                        : "border-warm-ivory/25 text-warm-ivory/85 hover:border-sage-green"
                    )}
                  >
                    {s.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Feature Row with Preloaded Crossfade Images */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] overflow-hidden rounded-xs bg-charcoal/80 relative">
                {SEASONS.map((s) => {
                  const isActive = s.key === activeSeason.key;
                  return (
                    <div
                      key={s.key}
                      aria-hidden={!isActive}
                      className={cn(
                        "absolute inset-0 transition-opacity duration-500 ease-out",
                        isActive
                          ? "opacity-100 z-10"
                          : "opacity-0 z-0 pointer-events-none"
                      )}
                    >
                      <div className="relative w-full h-full">
                        <SmoothImage
                          src={s.img}
                          alt={s.title}
                          fill
                          loading={preloadSeasons ? "eager" : "lazy"}
                          disableFade={preloadSeasons && !isActive}
                          sizes="(max-width: 1024px) 94vw, 56vw"
                          className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSeason.key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-gutter-lg"
                >
                  <span className="font-label text-label-md text-sage-green uppercase tracking-widest">
                    {activeSeason.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-soft-white text-balance">
                    {activeSeason.title}
                  </h3>
                  <p className="font-body text-body-lg text-warm-ivory/80 text-pretty">
                    {activeSeason.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg py-gutter-lg border-y border-warm-ivory/15">
                    <div>
                      <span className="font-label text-label-sm text-sage-green uppercase tracking-widest">
                        Loài hoa chủ đạo
                      </span>
                      <p className="font-body text-body-sm text-soft-white mt-gutter-xs">
                        {activeSeason.blooms}
                      </p>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-sage-green uppercase tracking-widest">
                        Bảng màu đặc trưng
                      </span>
                      <p className="font-body text-body-sm text-soft-white mt-gutter-xs">
                        {activeSeason.palette}
                      </p>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-sage-green uppercase tracking-widest">
                        Độ bền & Thời tiết
                      </span>
                      <p className="font-body text-body-sm text-soft-white mt-gutter-xs">
                        {activeSeason.longevity}
                      </p>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-sage-green uppercase tracking-widest">
                        Phù hợp không gian
                      </span>
                      <p className="font-body text-body-sm text-soft-white mt-gutter-xs">
                        {activeSeason.usage}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 4-Season Quick Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {SEASONS.map((s) => {
              const active = s.key === activeSeasonKey;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActiveSeasonKey(s.key)}
                  className={cn(
                    "text-left p-gutter-lg rounded-xs border transition-colors flex flex-col gap-gutter-sm cursor-pointer",
                    active
                      ? "border-sage-green bg-warm-ivory/10"
                      : "border-warm-ivory/20 bg-warm-ivory/5 hover:border-sage-green/70"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-sage-green uppercase tracking-wider tabular-nums">
                      {s.months}
                    </span>
                    <span
                      className={cn("w-2.5 h-2.5 rounded-full", s.dotColor)}
                    />
                  </div>
                  <p className="font-title text-title-md text-soft-white text-balance">
                    {s.cardTitle}
                  </p>
                  <p className="font-body text-body-sm text-warm-ivory/75 text-pretty">
                    {s.cardSummary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07: INTERACTIVE FAQ ACCORDION */}
      <section className="bg-soft-white py-section-sm border-t border-light-outline-variant/50">
        <div className="max-w-3xl mx-auto px-gutter-lg">
          <div className="text-center mb-gutter-xl flex flex-col items-center gap-gutter-xs">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              CÂU HỎI THƯỜNG GẶP
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
              Giải đáp nhanh về hoa sự kiện
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {EVENT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-gutter-lg py-gutter-md text-left flex items-center justify-between gap-gutter-md cursor-pointer"
                  >
                    <span className="font-title text-title-md text-charcoal">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-light-primary shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-gutter-lg pb-gutter-md pt-gutter-sm font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant/40">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
