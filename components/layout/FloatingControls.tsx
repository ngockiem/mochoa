"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Flower2,
  Heart,
  MessageCircle,
  X,
} from "lucide-react";
import { SIZE_PRICE_DELTA, type ProductSize } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";

const SIZES: ProductSize[] = ["Tiêu chuẩn", "Lớn", "Đặc biệt"];

const EVENT_TYPES = [
  "Tư vấn trang trí sự kiện",
  "Hoa cưới & Không gian tiệc",
  "Trang trí bàn gia tiên",
  "Hội thảo & Ra mắt thương hiệu",
  "Tiệc tối & Hoa định kỳ tuần",
];

export function FloatingControls() {
  const {
    toast,
    wishlist,
    toggleWishlist,
    addToCart,
    showToast,
    quickViewProduct,
    closeQuickView,
    isEventModalOpen,
    eventModalDefaultType,
    closeEventModal,
  } = useStore();

  const [showTop, setShowTop] = useState(false);
  const [selectedSize, setSelectedSize] = useState<ProductSize>("Tiêu chuẩn");
  const [eventName, setEventName] = useState("");
  const [eventPhone, setEventPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] = useState(eventModalDefaultType);
  const [eventNotes, setEventNotes] = useState("");

  useEffect(() => {
    setSelectedSize("Tiêu chuẩn");
  }, [quickViewProduct?.id]);

  useEffect(() => {
    setEventType(eventModalDefaultType);
  }, [eventModalDefaultType]);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 240);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleEventSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!eventName.trim() || !eventPhone.trim()) {
      showToast("Vui lòng nhập họ tên và số điện thoại liên hệ.");
      return;
    }
    closeEventModal();
    showToast(
      `Đã ghi nhận yêu cầu "${eventType}". Florist MỘC HOA sẽ phản hồi trong 30 phút.`
    );
    setEventName("");
    setEventPhone("");
    setEventDate("");
    setEventNotes("");
  }

  const quickPrice = quickViewProduct
    ? quickViewProduct.price + SIZE_PRICE_DELTA[selectedSize]
    : 0;
  const isSpecialSize = selectedSize === "Đặc biệt";
  const isWished = quickViewProduct
    ? wishlist.includes(quickViewProduct.id)
    : false;

  return (
    <>
      {/* Floating Zalo & Back-to-Top */}
      <div className="fixed bottom-6 right-5 sm:right-6 z-40 flex flex-col items-end gap-gutter-sm">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToTop}
              aria-label="Cuộn lên đầu trang"
              className="w-10 h-10 rounded-full bg-soft-white/95 border border-light-outline-variant text-charcoal shadow-md hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href="https://zalo.me/0901234567"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Liên hệ tư vấn qua Zalo"
          className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-full shadow-lg hover:bg-deep-olive transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="font-label text-label-md">Zalo Tư vấn</span>
        </a>
      </div>

      {/* Editorial Toast Feedback (bottom-left soft-white card) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-5 sm:left-6 z-50 max-w-sm bg-soft-white text-charcoal border border-light-outline-variant rounded-sm shadow-lg p-gutter-md flex items-center gap-gutter-md"
          >
            <span className="w-8 h-8 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
              <Flower2 className="w-4 h-4" />
            </span>
            <p className="font-label text-label-md text-charcoal leading-snug">
              {toast.text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product QuickView Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeQuickView}
              className="absolute inset-0 bg-charcoal/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={`Xem nhanh ${quickViewProduct.name}`}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-soft-white rounded-sm border border-light-outline-variant shadow-xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={closeQuickView}
                aria-label="Đóng xem nhanh"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-soft-white/90 border border-light-outline-variant/60 text-charcoal hover:bg-light-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[420px] bg-light-surface-container overflow-hidden">
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-300 ease-out",
                    isSpecialSize ? "opacity-0" : "opacity-100"
                  )}
                >
                  <div className="relative w-full h-full">
                    <SmoothImage
                      src={quickViewProduct.img}
                      alt={quickViewProduct.name}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 92vw, 384px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-300 ease-out",
                    isSpecialSize ? "opacity-100" : "opacity-0 pointer-events-none"
                  )}
                >
                  <div className="relative w-full h-full">
                    <SmoothImage
                      src={quickViewProduct.hoverImg}
                      alt={`${quickViewProduct.name} — ${quickViewProduct.hoverLabel}`}
                      fill
                      loading="eager"
                      disableFade
                      sizes="(max-width: 768px) 92vw, 384px"
                      className="object-cover"
                    />
                  </div>
                </div>
                {quickViewProduct.badge && (
                  <span className="absolute top-3 left-3 z-10 bg-soft-white/95 text-charcoal border border-light-outline-variant/50 px-2.5 py-1 rounded-xs font-label text-label-md">
                    {quickViewProduct.badge}
                  </span>
                )}
              </div>

              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-widest">
                    {quickViewProduct.occasion} · {quickViewProduct.style}
                  </span>
                  <h2 className="font-headline text-headline-md text-charcoal">
                    {quickViewProduct.name}
                  </h2>
                  <p className="font-title text-title-lg text-light-primary tabular-nums">
                    {formatVND(quickPrice)}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {quickViewProduct.desc}
                  </p>

                  {/* Size selector */}
                  <div className="pt-gutter-sm">
                    <span className="font-label text-label-md text-charcoal block mb-gutter-xs">
                      Chọn kích thước
                    </span>
                    <div className="grid grid-cols-3 gap-gutter-sm">
                      {SIZES.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                              "px-2.5 py-2 rounded-sm font-label text-label-md border transition-colors cursor-pointer",
                              active
                                ? "bg-light-primary text-light-on-primary border-light-primary"
                                : "bg-warm-ivory text-charcoal border-light-outline-variant hover:border-light-primary"
                            )}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant/50">
                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(quickViewProduct, selectedSize, 1);
                        closeQuickView();
                      }}
                      className="flex-1 bg-light-primary text-light-on-primary py-3 px-gutter-lg rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors cursor-pointer"
                    >
                      Thêm vào giỏ hoa
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        toggleWishlist(
                          quickViewProduct.id,
                          quickViewProduct.name
                        )
                      }
                      aria-label="Lưu vào yêu thích"
                      className={cn(
                        "w-11 h-11 rounded-sm border flex items-center justify-center transition-colors cursor-pointer",
                        isWished
                          ? "bg-dusty-rose/30 border-dusty-rose text-light-tertiary"
                          : "border-light-outline-variant text-charcoal hover:border-light-primary"
                      )}
                    >
                      <Heart
                        className={cn("w-4 h-4", isWished && "fill-current")}
                      />
                    </button>
                  </div>
                  <Link
                    href={`/cua-hang/${quickViewProduct.slug}`}
                    onClick={closeQuickView}
                    className="inline-flex items-center justify-center gap-1 font-label text-label-md text-light-primary hover:text-deep-olive py-1"
                  >
                    Xem chi tiết & hướng dẫn chăm hoa
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Event / Custom Bouquet Consultation Modal */}
      <AnimatePresence>
        {isEventModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeEventModal}
              className="absolute inset-0 bg-charcoal/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Đặt lịch tư vấn hoa sự kiện"
              className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-soft-white border border-light-outline-variant rounded-sm p-gutter-xl shadow-xl"
            >
              <header className="flex items-start justify-between pb-gutter-md border-b border-light-outline-variant">
                <div>
                  <h2 className="font-headline text-headline-sm text-charcoal">
                    Tư vấn & Báo giá hoa sự kiện
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Florist sẽ tư vấn bảng màu phù hợp và gửi báo giá trong 30
                    phút.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeEventModal}
                  aria-label="Đóng"
                  className="w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </header>

              <form
                onSubmit={handleEventSubmit}
                className="pt-gutter-lg flex flex-col gap-gutter-md"
              >
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-charcoal">
                    Họ tên của bạn *
                  </span>
                  <input
                    type="text"
                    required
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="bg-warm-ivory border border-light-outline-variant rounded-sm px-3 py-2.5 font-body text-body-sm text-charcoal focus:outline-none focus:border-light-primary"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-charcoal">
                      Số điện thoại / Zalo *
                    </span>
                    <input
                      type="tel"
                      required
                      value={eventPhone}
                      onChange={(e) => setEventPhone(e.target.value)}
                      placeholder="090 123 4567"
                      className="bg-warm-ivory border border-light-outline-variant rounded-sm px-3 py-2.5 font-body text-body-sm text-charcoal focus:outline-none focus:border-light-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-charcoal">
                      Ngày dự kiến
                    </span>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="bg-warm-ivory border border-light-outline-variant rounded-sm px-3 py-2.5 font-body text-body-sm text-charcoal focus:outline-none focus:border-light-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-charcoal">
                    Hạng mục quan tâm
                  </span>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="bg-warm-ivory border border-light-outline-variant rounded-sm px-3 py-2.5 font-body text-body-sm text-charcoal focus:outline-none focus:border-light-primary"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-charcoal">
                    Tông màu, địa điểm & ngân sách dự kiến
                  </span>
                  <textarea
                    rows={3}
                    value={eventNotes}
                    onChange={(e) => setEventNotes(e.target.value)}
                    placeholder="Ví dụ: Tiệc cưới sân vườn Thủ Đức, tông kem hồng dịu, ngân sách khoảng 20.000.000đ..."
                    className="bg-warm-ivory border border-light-outline-variant rounded-sm px-3 py-2.5 font-body text-body-sm text-charcoal focus:outline-none focus:border-light-primary resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full bg-light-primary text-light-on-primary py-3 rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors cursor-pointer"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
