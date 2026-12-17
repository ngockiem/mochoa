import type { Metadata } from "next";
import { CartCheckoutClient } from "@/components/cart/CartCheckoutClient";

export const metadata: Metadata = {
  title: "Giỏ hàng & Thanh toán",
  description:
    "Hoàn tất đặt hoa tươi giao hỏa tốc 2 giờ tại MỘC HOA Thủ Đức kèm thiệp viết tay và mã ưu đãi.",
};

export default function CartPage() {
  return <CartCheckoutClient />;
}
