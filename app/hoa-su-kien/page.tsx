import type { Metadata } from "next";
import { EventsClient } from "@/components/events/EventsClient";

export const metadata: Metadata = {
  title: "Dịch vụ trang trí hoa sự kiện & Mùa hoa",
  description:
    "Trang trí hoa cưới sân vườn, lễ gia tiên truyền thống, sự kiện doanh nghiệp & lịch hoa 4 mùa tại MỘC HOA Thủ Đức.",
};

export default function EventsPage() {
  return <EventsClient />;
}
