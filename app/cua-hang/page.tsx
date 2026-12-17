import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";

export const metadata: Metadata = {
  title: "Cửa hàng hoa Thủ Đức",
  description:
    "Khám phá 15 thiết kế hoa tươi thủ công tại MỘC HOA Thủ Đức: bó hoa hồng Juliet, tulip trắng, hộp hoa, giỏ hoa khai trương, hoa Việt & vòng hoa trang nghiêm.",
};

function ShopFallback() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 py-20 text-center text-sm text-light-on-surface-variant">
      Đang tải danh sách hoa tươi MỘC HOA...
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopClient />
    </Suspense>
  );
}
