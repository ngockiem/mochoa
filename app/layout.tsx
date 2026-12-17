import type { Metadata } from "next";
import {
  Baloo_2,
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Dancing_Script,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { DemoNotice } from "@/components/layout/DemoNotice";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingControls } from "@/components/layout/FloatingControls";
import { PageTransition } from "@/components/ui/PageTransition";

const baloo = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dancing = Dancing_Script({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mochoa.nklamweb.com"),
  title: {
    default: "MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
    template: "%s | MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
  },
  description:
    "Tiệm hoa tươi thủ công tại Thủ Đức, TP.HCM. Thiết kế bó hoa, hộp hoa, giỏ hoa khai trương, hoa cưới & sự kiện với nguồn hoa tuyển chọn mỗi sáng và giao nhanh 2 giờ.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://mochoa.nklamweb.com",
    siteName: "MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
    title: "MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
    description:
      "Hoa tươi thủ công mỗi sáng tại 42 Võ Văn Ngân, Thủ Đức. Gửi trao cảm xúc tinh tế qua từng bó hoa, thiệp viết tay và dịch vụ hoa sự kiện nghệ thuật.",
    images: [
      {
        url: "/images/about_storefront.webp",
        width: 1200,
        height: 630,
        alt: "MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MỘC HOA — Tiệm Hoa Tươi Thủ Đức",
    description:
      "Tiệm hoa tươi thủ công tại Thủ Đức. Bó hoa nghệ thuật, hoa sự kiện & giao nhanh 2 giờ tại TP.HCM.",
    images: ["/images/about_storefront.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${baloo.variable} ${beVietnam.variable} ${cormorant.variable} ${dancing.variable}`}
    >
      <body className="font-body antialiased bg-warm-ivory text-charcoal min-h-screen flex flex-col overflow-x-clip selection:bg-light-secondary-container selection:text-light-primary">
        <StoreProvider>
          <DemoNotice />
          <SiteHeader />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
          <FloatingControls />
        </StoreProvider>
      </body>
    </html>
  );
}
