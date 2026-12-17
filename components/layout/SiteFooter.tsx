import Link from "next/link";
import { Sprout } from "lucide-react";

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="bg-soft-white border-t border-light-outline-variant"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl py-section-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-2xl">
        {/* Col 1: Brand */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm w-fit"
          >
            <Sprout
              className="w-6 h-6 text-light-primary shrink-0"
              strokeWidth={1.6}
            />
            <span className="font-headline text-headline-md text-charcoal tracking-wider">
              MỘC HOA
            </span>
          </Link>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
            Tiệm hoa tươi tại Thủ Đức — nơi nghệ thuật sắp đặt hoa, thiên nhiên
            và những món quà tinh tế gặp gỡ.
          </p>
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-charcoal border-b border-charcoal hover:text-light-primary hover:border-light-primary transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-charcoal border-b border-charcoal hover:text-light-primary hover:border-light-primary transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://zalo.me/0901234567"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-charcoal border-b border-charcoal hover:text-light-primary hover:border-light-primary transition-colors"
            >
              Zalo OA
            </a>
          </div>
        </div>

        {/* Col 2: Khám phá */}
        <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-charcoal uppercase tracking-widest mb-gutter-xs">
            Khám phá
          </h3>
          <Link
            href="/cua-hang"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-charcoal transition-colors"
          >
            Cửa hàng hoa
          </Link>
          <Link
            href="/#occasions"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-charcoal transition-colors"
          >
            Dịp đặc biệt
          </Link>
          <Link
            href="/hoa-su-kien"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-charcoal transition-colors"
          >
            Hoa sự kiện
          </Link>
          <Link
            href="/hoa-su-kien#seasonal"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-charcoal transition-colors"
          >
            Bộ sưu tập mùa
          </Link>
          <Link
            href="/ve-chung-toi"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-charcoal transition-colors"
          >
            Về chúng tôi
          </Link>
        </div>

        {/* Col 3: Hỗ trợ & Giao nhận */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-charcoal uppercase tracking-widest mb-gutter-xs">
            Hỗ trợ & Giao nhận
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Giao hoa hỏa tốc 2 giờ tại Thủ Đức & TP.HCM
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Thanh toán: Chuyển khoản, VNPay, MoMo, Thẻ
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Chăm sóc hoa tươi tại nhà
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Chính sách đổi trả & bảo hành hoa
          </p>
        </div>

        {/* Col 4: Liên hệ Tiệm hoa */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-charcoal uppercase tracking-widest mb-gutter-xs">
            Liên hệ Tiệm hoa
          </h3>
          <p className="font-body text-body-sm text-charcoal text-balance">
            42 Võ Văn Ngân, Phường Thủ Đức, TP. Hồ Chí Minh
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Điện thoại:{" "}
            <a href="tel:02838986688" className="hover:text-charcoal">
              028 3898 6688
            </a>
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Zalo tư vấn: 090 123 4567
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Giờ mở cửa: Thứ 2 – Chủ Nhật (08:00 – 20:30)
          </p>
        </div>
      </div>

      <div className="border-t border-light-outline-variant/50 py-gutter-lg text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          © 2026 MỘC HOA · Thủ Đức, TP. Hồ Chí Minh.
        </p>
      </div>
    </footer>
  );
}
