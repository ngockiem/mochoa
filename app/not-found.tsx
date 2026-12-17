import Link from "next/link";
import { ArrowLeft, Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex-1 flex items-center justify-center py-20 px-5 bg-warm-ivory">
      <div className="max-w-md text-center space-y-5">
        <span className="w-14 h-14 mx-auto rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
          <Flower2 className="w-7 h-7" />
        </span>
        <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-deep-olive tabular-nums">
          404 · Không tìm thấy trang
        </p>
        <h1 className="font-headline font-bold text-3xl sm:text-4xl text-charcoal">
          Trang bạn tìm không tồn tại
        </h1>
        <p className="text-sm text-light-on-surface-variant leading-relaxed">
          Có thể liên kết đã được thay đổi hoặc mẫu hoa không còn hiển thị. Mời
          bạn quay lại trang chủ MỘC HOA Thủ Đức nhé.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-light-primary text-soft-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded-full hover:bg-deep-olive transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Về trang chủ MỘC HOA
          </Link>
        </div>
      </div>
    </section>
  );
}
