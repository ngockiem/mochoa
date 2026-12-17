import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import {
  BotanicalDivider,
  PageHeaderWreaths,
} from "@/components/ui/BotanicalDivider";

export const metadata: Metadata = {
  title: "Về chúng tôi · Tiệm hoa tươi Thủ Đức",
  description:
    "Câu chuyện của MỘC HOA — tiệm hoa nhỏ tại 42 Võ Văn Ngân, Linh Chiểu, TP. Thủ Đức chuyên cung cấp các dòng hoa tươi làm đẹp cuộc sống.",
};

const CORE_VALUES = [
  {
    eyebrow: "01 · NGUỒN HOA",
    title: "Hoa Việt & Nhập khẩu",
    desc: "Ưu tiên sen Đồng Tháp, cúc họa mi Đà Lạt kết hợp cùng hồng Ecuador, mẫu đơn và tulip theo mùa.",
  },
  {
    eyebrow: "02 · CHẤT LIỆU",
    title: "Giấy lanh & Gốm mộc",
    desc: "Hạn chế nhựa dùng một lần; thay bằng giấy gói sợi lanh, giỏ mây đan tay và bình gốm Bát Tràng.",
  },
  {
    eyebrow: "03 · CÁ NHÂN HÓA",
    title: "Thiệp viết tay miễn phí",
    desc: "Mỗi bó hoa đều đi kèm tấm thiệp giấy mỹ thuật dập nổi được chép tay nắn nót theo lời chúc riêng.",
  },
  {
    eyebrow: "04 · AN TÂM",
    title: "Chụp ảnh trước khi giao",
    desc: "Luôn gửi ảnh bó hoa hoàn thiện qua Zalo để bạn duyệt trước khi nhân viên giao hoa xuất phát.",
  },
];

export default function AboutPage() {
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
              Về chúng tôi
            </span>
          </nav>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-charcoal text-balance">
            Câu chuyện của MỘC HOA
          </h1>
          <BotanicalDivider />
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Tiệm hoa nhỏ chuyên cung cấp các dòng hoa tươi làm đẹp cuộc sống
          </p>
        </div>
      </section>

      {/* SECTION 03: BRAND STORY & PHILOSOPHY */}
      <section id="story" className="bg-soft-white py-section-sm lg:py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-xs bg-light-surface-container relative">
              <SmoothImage
                src="/images/about_storefront.webp"
                alt="Mặt tiền tiệm hoa MỘC HOA trên đường Võ Văn Ngân, TP. Thủ Đức"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Về MỘC HOA
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              MỘC HOA ra đời từ tình yêu giản dị dành cho những cành hoa tươi
              mỗi sớm mai — nơi một bó hoa đẹp không cần quá cầu kỳ hay phô
              trương, chỉ cần đúng mùa, giữ trọn sắc hương tự nhiên và mang theo
              tấm lòng của người tặng.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Mỗi sáng sớm tại Thủ Đức, những người thợ cắm hoa của tiệm trực
              tiếp chọn từng cành hoa từ nhà vườn Đà Lạt, tỉ mỉ tỉa lá, dưỡng
              nước rồi gói ghém bằng giấy lanh mộc mạc và dây ruy băng mềm để
              trao đến tay bạn một cách trọn vẹn nhất.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04: OUR CRAFT & COMMITMENTS */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant/50 py-section-sm lg:py-section-md">
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl">
          <div className="text-center max-w-2xl mx-auto mb-gutter-2xl flex flex-col items-center gap-gutter-xs">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              GIÁ TRỊ CỐT LÕI
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Điều làm nên một thiết kế MỘC HOA
            </h2>
            <BotanicalDivider />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {CORE_VALUES.map((val) => (
              <div
                key={val.eyebrow}
                className="bg-soft-white border border-light-outline-variant/50 p-gutter-xl rounded-xs flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                  {val.eyebrow}
                </span>
                <h3 className="font-title text-title-md text-charcoal">
                  {val.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: THỦ ĐỨC STUDIO SPACE & VISIT US */}
      <section
        id="visit"
        className="bg-soft-white py-section-sm lg:py-section-md scroll-mt-24"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg lg:px-gutter-2xl flex flex-col gap-gutter-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
                GHÉ THĂM
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
                Ghé tiệm MỘC HOA tại Thủ Đức
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Nằm ngay mặt tiền đường Võ Văn Ngân, tiệm luôn mở cửa chào đón
                bạn ghé chọn hoa tươi mỗi ngày và đặt gói theo yêu cầu.
              </p>

              <div className="bg-warm-ivory border border-light-outline-variant/60 rounded-xs p-gutter-xl flex flex-col divide-y divide-light-outline-variant/50">
                <div className="flex items-start gap-gutter-md pb-gutter-md">
                  <MapPin
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <span className="font-label text-label-sm text-light-primary uppercase tracking-widest block">
                      Địa chỉ
                    </span>
                    <p className="font-label text-label-md text-charcoal mt-0.5">
                      42 Võ Văn Ngân, Linh Chiểu, TP. Thủ Đức
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Cách Vincom Thủ Đức 3 phút, có chỗ đậu xe.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md py-gutter-md">
                  <Clock
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <span className="font-label text-label-sm text-light-primary uppercase tracking-widest block">
                      Giờ mở cửa
                    </span>
                    <p className="font-label text-label-md text-charcoal mt-0.5">
                      Thứ 2 – Chủ Nhật · 08:00 – 20:30
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Hỗ trợ giao sớm từ 07:00 khi đặt trước 1 ngày.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md pt-gutter-md">
                  <Phone
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <span className="font-label text-label-sm text-light-primary uppercase tracking-widest block">
                      Liên hệ nhanh
                    </span>
                    <p className="font-label text-label-md text-charcoal tabular-nums mt-0.5">
                      ĐT: 028 3898 6688 · Zalo: 090 123 4567
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Thợ cắm hoa trực máy tư vấn & gửi ảnh hoa mỗi ngày.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-gutter-md">
              <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-xs bg-light-surface-container relative">
                <SmoothImage
                  src="/images/about_interior_main.webp"
                  alt="Không gian bên trong tiệm hoa MỘC HOA nhìn ra mặt tiền đường Võ Văn Ngân"
                  fill
                  sizes="(max-width: 1024px) 94vw, 56vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xs bg-light-surface-container relative">
                <SmoothImage
                  src="/images/about_interior_display.webp"
                  alt="Kệ trưng bày các loại hoa tươi theo mùa bên trong tiệm MỘC HOA"
                  fill
                  sizes="(max-width: 1024px) 47vw, 28vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xs bg-light-surface-container relative">
                <SmoothImage
                  src="/images/about_interior_counter.webp"
                  alt="Bàn gói hoa với giấy lanh và ruy băng lụa tại tiệm MỘC HOA"
                  fill
                  sizes="(max-width: 1024px) 47vw, 28vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
