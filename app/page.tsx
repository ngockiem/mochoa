import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
  description:
    "Tiệm hoa tươi thủ công tại 42 Võ Văn Ngân, Thủ Đức. Bó hoa hồng Juliet, tulip trắng, sen hồng Đồng Tháp, hoa cưới & sự kiện — giao nhanh 2 giờ tại TP.HCM.",
};

export default function HomePage() {
  return <HomeClient />;
}
