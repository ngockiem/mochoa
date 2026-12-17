"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Landmark,
  Minus,
  Plus,
  QrCode,
  Trash2,
  Wallet,
} from "lucide-react";
import { CARD_SUGGESTIONS, DELIVERY_SLOTS } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { SmoothImage } from "@/components/ui/SmoothImage";
import {
  BotanicalDivider,
  PageHeaderWreaths,
} from "@/components/ui/BotanicalDivider";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";

type CardType = "standard" | "premium";
type PaymentMethod = "vietqr" | "ewallet" | "cod";

const SLOT_OPTIONS: SelectOption[] = DELIVERY_SLOTS.map((slot) => ({
  value: slot,
  label: slot,
}));

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function formatDateVN(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function getTodayStart(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function CartCheckoutClient() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateCartQty,
    removeCartItem,
    clearCart,
    showToast,
  } = useStore();

  // Sender & Recipient
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [isSelfRecipient, setIsSelfRecipient] = useState(false);
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [address, setAddress] = useState("");
  const [outsideThuDuc, setOutsideThuDuc] = useState(false);
  const [deliveryNote, setDeliveryNote] = useState("");

  // Custom Calendar Datepicker
  const [today] = useState<Date>(() => getTodayStart());
  const [selectedDate, setSelectedDate] = useState<Date>(() => getTodayStart());
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const calendarRef = useRef<HTMLDivElement | null>(null);

  // Delivery Slot (default matches template: Sáng (08:00 – 11:30))
  const [deliverySlot, setDeliverySlot] = useState<string>(DELIVERY_SLOTS[1]);

  // Greeting Card
  const [cardType, setCardType] = useState<CardType>("standard");
  const [cardMessage, setCardMessage] = useState(
    "Chúc mừng sinh nhật thật rực rỡ và nhiều niềm vui!"
  );
  const [cardSender, setCardSender] = useState("Minh Anh");

  // Promo Code
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("vietqr");

  // Submitted Order Confirmation
  const [submittedOrder, setSubmittedOrder] = useState<{
    code: string;
    total: number;
    recipient: string;
    dateStr: string;
    slot: string;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (isSelfRecipient) {
      setRecipientName(senderName);
      setRecipientPhone(senderPhone);
    }
  }, [isSelfRecipient, senderName, senderPhone]);

  useEffect(() => {
    if (!calendarOpen) return;
    function onDown(e: MouseEvent) {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node)
      ) {
        setCalendarOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setCalendarOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [calendarOpen]);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: Array<Date | null> = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(year, month, d));
    }
    return cells;
  }, [viewMonth]);

  const cardFee = cart.length > 0 && cardType === "premium" ? 35000 : 0;
  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    if (outsideThuDuc) return 35000;
    return cartSubtotal >= 700000 ? 0 : 30000;
  }, [cart.length, outsideThuDuc, cartSubtotal]);

  const promoDiscount = promoApplied
    ? Math.round((cartSubtotal + cardFee) * 0.1)
    : 0;
  const grandTotal = Math.max(
    0,
    cartSubtotal + cardFee + shippingFee - promoDiscount
  );

  function handleApplyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === "MOCHOA10") {
      setPromoApplied(true);
      showToast("Đã áp dụng mã ưu đãi MOCHOA10 (giảm 10%).");
    } else {
      showToast("Mã ưu đãi chưa đúng. Thử nhập mã MOCHOA10.");
    }
  }

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Giỏ hàng của bạn hiện đang trống.");
      return;
    }
    if (!senderName.trim() || !senderPhone.trim()) {
      showToast("Vui lòng nhập họ tên và số điện thoại người đặt.");
      return;
    }
    if (!recipientName.trim() || !recipientPhone.trim() || !address.trim()) {
      showToast("Vui lòng nhập đầy đủ thông tin và địa chỉ người nhận.");
      return;
    }

    setSubmittedOrder({
      code: "MH-2026-8421",
      total: grandTotal,
      recipient: recipientName.trim(),
      dateStr: formatDateVN(selectedDate),
      slot: deliverySlot,
      itemCount: cartCount,
    });
    clearCart();
    setPromoApplied(false);
    setPromoInput("");
    showToast("Đặt hoa thành công! MỘC HOA sẽ gửi ảnh xác nhận qua Zalo.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="w-full overflow-x-clip">
      {/* SECTION 02: EDITORIAL HERO HEADER */}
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
              Giỏ hàng & Thanh toán
            </span>
          </nav>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-charcoal text-balance">
            Giỏ hàng & Thanh toán
          </h1>
          <BotanicalDivider />
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Kiểm tra bó hoa đã chọn, viết lời nhắn và hoàn tất thông tin giao
            nhận, thanh toán.
          </p>
        </div>
      </section>

      {/* SECTION 03: CART & CHECKOUT WORKSPACE */}
      <section id="cart-section" className="py-section-sm lg:py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          {/* Order Confirmation Banner */}
          <AnimatePresence>
            {submittedOrder && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-gutter-2xl bg-light-secondary-container/60 border border-light-primary/40 rounded-xs p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg"
              >
                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                      Đặt hoa thành công · Mã đơn{" "}
                      <span className="tabular-nums">{submittedOrder.code}</span>
                    </span>
                    <h2 className="font-headline text-headline-sm sm:text-headline-md text-charcoal">
                      MỘC HOA đã tiếp nhận đơn hoa của bạn
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      Đơn gồm {submittedOrder.itemCount} sản phẩm (
                      {formatVND(submittedOrder.total)}) giao đến{" "}
                      {submittedOrder.recipient} vào {submittedOrder.dateStr} ·{" "}
                      {submittedOrder.slot}. Florist sẽ chụp ảnh hoàn thiện gửi
                      Zalo trước khi giao.
                    </p>
                  </div>
                </div>
                <Link
                  href="/cua-hang"
                  className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3 rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors shrink-0"
                >
                  Tiếp tục xem hoa
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={handleCheckoutSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start"
          >
            {/* LEFT COLUMN: THÔNG TIN GIAO NHẬN + GHI LỜI NHẮN & CHỌN THIỆP */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-xl">
              {/* 1. Thông tin giao nhận */}
              <div className="bg-soft-white border border-light-outline-variant/60 rounded-xs p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/50">
                  <h2 className="font-headline text-headline-sm sm:text-headline-md text-charcoal">
                    Thông tin giao nhận
                  </h2>
                  <label className="inline-flex items-center gap-gutter-xs cursor-pointer font-body text-body-sm text-light-on-surface-variant select-none">
                    <input
                      type="checkbox"
                      checked={isSelfRecipient}
                      onChange={(e) => setIsSelfRecipient(e.target.checked)}
                      className="rounded-xs border-light-outline accent-light-primary"
                    />
                    <span>Tôi là người nhận hoa</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label
                      htmlFor="buyer-name"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Họ tên người đặt *
                    </label>
                    <input
                      id="buyer-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Nguyễn Minh Anh"
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="buyer-phone"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      id="buyer-phone"
                      type="tel"
                      required
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="090 123 4567"
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-outline tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="recipient-name"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Tên người nhận hoa *
                    </label>
                    <input
                      id="recipient-name"
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => {
                        setIsSelfRecipient(false);
                        setRecipientName(e.target.value);
                      }}
                      placeholder="Trần Thảo Vy"
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="recipient-phone"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Số điện thoại người nhận *
                    </label>
                    <input
                      id="recipient-phone"
                      type="tel"
                      required
                      value={recipientPhone}
                      onChange={(e) => {
                        setIsSelfRecipient(false);
                        setRecipientPhone(e.target.value);
                      }}
                      placeholder="091 234 5678"
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-outline tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="delivery-address"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Địa chỉ giao hoa chi tiết *
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Số nhà, tên đường, phường/xã, TP. Hồ Chí Minh"
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                    <label className="mt-gutter-sm inline-flex items-center gap-gutter-xs cursor-pointer font-body text-body-sm text-light-on-surface-variant select-none">
                      <input
                        type="checkbox"
                        checked={outsideThuDuc}
                        onChange={(e) => setOutsideThuDuc(e.target.checked)}
                        className="rounded-xs border-light-outline accent-light-primary"
                      />
                      <span>Ngoài phường Thủ Đức (+35.000đ phí giao hoa)</span>
                    </label>
                  </div>

                  {/* Smooth Custom Datepicker */}
                  <div ref={calendarRef} className="relative">
                    <span className="font-label text-label-md text-charcoal block mb-gutter-xs">
                      Ngày giao hoa *
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalendarOpen((o) => !o)}
                      aria-haspopup="dialog"
                      aria-expanded={calendarOpen}
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal flex items-center justify-between gap-gutter-sm hover:border-light-primary focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors cursor-pointer"
                    >
                      <span className="tabular-nums">
                        {formatDateVN(selectedDate)}
                      </span>
                      <Calendar className="w-4 h-4 text-light-primary shrink-0" />
                    </button>

                    <AnimatePresence>
                      {calendarOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full mt-1.5 z-40 w-72 bg-soft-white border border-light-outline-variant rounded-sm shadow-lg p-gutter-md"
                        >
                          <div className="flex items-center justify-between mb-gutter-sm">
                            <button
                              type="button"
                              onClick={() =>
                                setViewMonth(
                                  new Date(
                                    viewMonth.getFullYear(),
                                    viewMonth.getMonth() - 1,
                                    1
                                  )
                                )
                              }
                              aria-label="Tháng trước"
                              className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-light-surface-container text-charcoal transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <span className="font-label text-label-md text-charcoal">
                              Tháng {viewMonth.getMonth() + 1},{" "}
                              {viewMonth.getFullYear()}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setViewMonth(
                                  new Date(
                                    viewMonth.getFullYear(),
                                    viewMonth.getMonth() + 1,
                                    1
                                  )
                                )
                              }
                              aria-label="Tháng sau"
                              className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-light-surface-container text-charcoal transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center font-label text-label-sm text-light-on-surface-variant mb-1">
                            {WEEKDAYS.map((w) => (
                              <span key={w}>{w}</span>
                            ))}
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center">
                            {calendarCells.map((day, i) => {
                              if (!day) return <span key={`empty-${i}`} />;
                              const isPast = day < today;
                              const isSelected =
                                day.getTime() === selectedDate.getTime();
                              const isToday = day.getTime() === today.getTime();

                              return (
                                <button
                                  key={day.toISOString()}
                                  type="button"
                                  disabled={isPast}
                                  onClick={() => {
                                    setSelectedDate(day);
                                    setCalendarOpen(false);
                                  }}
                                  className={cn(
                                    "h-8 rounded-sm font-body text-body-sm tabular-nums transition-colors",
                                    isPast &&
                                      "text-light-outline-variant cursor-not-allowed",
                                    !isPast &&
                                      !isSelected &&
                                      "text-charcoal hover:bg-warm-ivory cursor-pointer",
                                    isToday &&
                                      !isSelected &&
                                      "border border-light-primary/50 font-medium",
                                    isSelected &&
                                      "bg-light-primary text-light-on-primary font-medium cursor-pointer"
                                  )}
                                >
                                  {day.getDate()}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Smooth Custom Select Box */}
                  <div>
                    <span className="font-label text-label-md text-charcoal block mb-gutter-xs">
                      Khung giờ giao *
                    </span>
                    <CustomSelect
                      value={deliverySlot}
                      onChange={setDeliverySlot}
                      options={SLOT_OPTIONS}
                      ariaLabel="Chọn khung giờ giao"
                      buttonClassName="py-2.5"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="delivery-note"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Ghi chú giao hàng (tùy chọn)
                    </label>
                    <input
                      id="delivery-note"
                      type="text"
                      value={deliveryNote}
                      onChange={(e) => setDeliveryNote(e.target.value)}
                      placeholder="Ví dụ: Gọi trước khi đến 15 phút, giao tại sảnh lễ tân..."
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Ghi lời nhắn & Chọn thiệp */}
              <div className="bg-soft-white border border-light-outline-variant/60 rounded-xs p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
                <div className="pb-gutter-md border-b border-light-outline-variant/50">
                  <h2 className="font-headline text-headline-sm sm:text-headline-md text-charcoal">
                    Ghi lời nhắn & Chọn thiệp
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <label
                    className={cn(
                      "flex flex-col gap-gutter-xs p-gutter-md bg-warm-ivory border rounded-xs cursor-pointer transition-colors",
                      cardType === "standard"
                        ? "border-light-primary"
                        : "border-light-outline-variant/60 hover:border-light-primary"
                    )}
                  >
                    <span className="flex items-center gap-gutter-xs">
                      <input
                        type="radio"
                        name="card_type"
                        checked={cardType === "standard"}
                        onChange={() => setCardType("standard")}
                        className="accent-light-primary"
                      />
                      <span className="font-body text-body-sm text-charcoal">
                        Giấy thiệp thường gấp gọn
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-light-primary self-end">
                      Miễn phí
                    </span>
                  </label>

                  <label
                    className={cn(
                      "flex flex-col gap-gutter-xs p-gutter-md bg-warm-ivory border rounded-xs cursor-pointer transition-colors",
                      cardType === "premium"
                        ? "border-light-primary"
                        : "border-light-outline-variant/60 hover:border-light-primary"
                    )}
                  >
                    <span className="flex items-center gap-gutter-xs">
                      <input
                        type="radio"
                        name="card_type"
                        checked={cardType === "premium"}
                        onChange={() => setCardType("premium")}
                        className="accent-light-primary"
                      />
                      <span className="font-body text-body-sm text-charcoal">
                        Thiệp nổi, giấy thơm & sáp
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-charcoal tabular-nums self-end">
                      +35.000đ
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-widest mr-1">
                    Gợi ý:
                  </span>
                  {CARD_SUGGESTIONS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setCardMessage(item.text)}
                      className="px-gutter-md py-1.5 rounded-full bg-warm-ivory border border-light-outline-variant/70 font-body text-body-sm text-charcoal hover:border-light-primary transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="card-message"
                    className="font-label text-label-md text-charcoal block mb-gutter-xs"
                  >
                    Nội dung lời nhắn
                  </label>
                  <textarea
                    id="card-message"
                    rows={2}
                    value={cardMessage}
                    onChange={(e) => setCardMessage(e.target.value)}
                    placeholder="Viết lời chúc của bạn tại đây..."
                    className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary resize-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <label
                      htmlFor="card-sender"
                      className="font-label text-label-md text-charcoal block mb-gutter-xs"
                    >
                      Tên người gửi trên thiệp
                    </label>
                    <input
                      id="card-sender"
                      type="text"
                      value={cardSender}
                      onChange={(e) => setCardSender(e.target.value)}
                      placeholder="Để trống nếu muốn giữ bí mật"
                      className="w-full bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>

                  <div className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-primary uppercase tracking-widest">
                      Xem trước thiệp
                    </span>
                    <p className="font-handwriting text-[22px] sm:text-[24px] text-charcoal leading-snug">
                      “
                      {cardMessage.trim() ||
                        "Viết lời chúc yêu thương của bạn tại đây..."}
                      ”
                    </p>
                    {cardSender.trim() && (
                      <p className="font-handwriting text-body-lg text-light-on-surface-variant text-right">
                        — {cardSender}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: HOA TRONG GIỎ + TÓM TẮT + THANH TOÁN */}
            <aside className="lg:col-span-6 lg:sticky lg:top-28 flex flex-col gap-gutter-lg">
              <div className="bg-soft-white border border-light-outline-variant/70 rounded-xs p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
                {/* 1. Hoa trong giỏ */}
                <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/50">
                  <h2 className="font-headline text-headline-sm sm:text-headline-md text-charcoal">
                    Hoa trong giỏ (<span className="tabular-nums">{cartCount}</span>)
                  </h2>
                  <Link
                    href="/cua-hang"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary border-b border-light-primary pb-0.5 hover:text-deep-olive"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Chọn thêm hoa</span>
                  </Link>
                </div>

                {cart.length === 0 ? (
                  <div className="py-gutter-lg text-center flex flex-col items-center gap-gutter-md">
                    <Flower2
                      className="w-10 h-10 text-sage-green"
                      strokeWidth={1.5}
                    />
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Giỏ hàng của bạn hiện đang trống.
                    </p>
                    <Link
                      href="/cua-hang"
                      className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3 rounded-sm font-label text-label-lg hover:bg-deep-olive transition-colors"
                    >
                      Khám phá Cửa hàng hoa
                    </Link>
                  </div>
                ) : (
                  <div className="max-h-[280px] overflow-y-auto pr-1 flex flex-col divide-y divide-light-outline-variant/50">
                    {cart.map((item) => (
                      <div
                        key={item.key}
                        className="py-gutter-sm first:pt-0 flex items-center gap-gutter-md"
                      >
                        <div className="relative w-16 h-20 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
                          <SmoothImage
                            src={item.img}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/cua-hang/${item.slug}`}
                            className="block font-headline text-title-md text-charcoal truncate hover:text-light-primary"
                          >
                            {item.name}
                          </Link>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            Kích thước: {item.size}
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center border border-light-outline-variant rounded-sm bg-warm-ivory">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.key, -1)}
                                aria-label="Giảm số lượng"
                                className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-light-primary cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 font-body text-body-sm tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.key, 1)}
                                aria-label="Tăng số lượng"
                                className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-light-primary cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-title text-title-md text-charcoal tabular-nums">
                              {formatVND(item.unitPrice * item.qty)}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCartItem(item.key)}
                          aria-label={`Xóa ${item.name}`}
                          className="text-light-on-surface-variant hover:text-light-error transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* 2. Tóm tắt chi phí & Mã ưu đãi */}
                <div className="pt-gutter-md border-t border-light-outline-variant/50 flex flex-col gap-gutter-sm font-body text-body-md">
                  <div className="flex items-center justify-between">
                    <span className="text-light-on-surface-variant">
                      Tạm tính hoa
                    </span>
                    <span className="text-charcoal tabular-nums">
                      {formatVND(cartSubtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-light-on-surface-variant">
                      Thiệp tặng kèm
                    </span>
                    <span className="text-charcoal tabular-nums">
                      {cardFee === 0 ? "Miễn phí" : `+${formatVND(cardFee)}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-light-on-surface-variant">
                      Phí giao hoa (Phường Thủ Đức & TP.HCM)
                    </span>
                    <span className="text-light-primary tabular-nums">
                      {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                    </span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex items-center justify-between text-light-primary">
                      <span>Ưu đãi (MOCHOA10)</span>
                      <span className="tabular-nums">
                        -{formatVND(promoDiscount)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Nhập mã ưu đãi (vd: MOCHOA10)"
                      aria-label="Mã ưu đãi"
                      className="flex-1 bg-warm-ivory border border-light-outline-variant rounded-sm px-gutter-md py-2 font-body text-body-sm text-charcoal uppercase focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-gutter-lg py-2 rounded-sm border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between font-body text-body-sm text-light-primary">
                      <span>Đang áp dụng mã MOCHOA10 (-10%)</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPromoApplied(false);
                          setPromoInput("");
                        }}
                        className="underline cursor-pointer"
                      >
                        Gỡ mã
                      </button>
                    </div>
                  )}
                </div>

                {/* 3. Compact 3-Column Phương thức thanh toán */}
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-charcoal">
                    Phương thức thanh toán
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-xs">
                    {[
                      {
                        key: "vietqr" as PaymentMethod,
                        label: "VietQR",
                        icon: Landmark,
                      },
                      {
                        key: "ewallet" as PaymentMethod,
                        label: "MoMo / VNPay",
                        icon: QrCode,
                      },
                      {
                        key: "cod" as PaymentMethod,
                        label: "COD",
                        icon: Wallet,
                      },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const active = paymentMethod === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setPaymentMethod(opt.key)}
                          className={cn(
                            "flex flex-col items-center justify-center gap-1 p-gutter-sm bg-warm-ivory border rounded-xs cursor-pointer text-center transition-colors",
                            active
                              ? "border-light-primary"
                              : "border-light-outline-variant/60 hover:border-light-primary"
                          )}
                        >
                          <Icon className="w-5 h-5 text-light-primary" />
                          <span className="font-label text-label-sm text-charcoal">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence initial={false}>
                    {paymentMethod === "vietqr" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-gutter-sm bg-warm-ivory/80 border border-light-outline-variant/60 rounded-xs flex flex-wrap items-center justify-between gap-gutter-xs font-body text-body-sm">
                          <span className="text-light-on-surface-variant">
                            Vietcombank · CN Thủ Đức
                          </span>
                          <span className="text-charcoal font-medium tabular-nums">
                            1029 3847 56 · TIỆM HOA MỘC HOA
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 4. Grand Total & Submit Button */}
                <div className="pt-gutter-md border-t border-light-outline-variant flex items-baseline justify-between">
                  <span className="font-title text-title-lg text-charcoal">
                    Tổng thanh toán
                  </span>
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    {formatVND(grandTotal)}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-4 rounded-sm font-label text-label-lg hover:bg-deep-olive disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>Xác nhận đặt hoa & Thanh toán</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Đã mặc định kèm gói giấy lanh, gửi ảnh duyệt qua Zalo trước
                  khi giao và miễn phí giao phường Thủ Đức cho đơn từ 700.000đ.
                </p>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}
