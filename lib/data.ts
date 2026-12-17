export type ProductOccasion =
  | "Sinh nhật"
  | "Kỷ niệm & Tình yêu"
  | "Chúc mừng"
  | "Khai trương"
  | "Chia buồn & Thăm hỏi";

export type ProductStyle =
  | "Bó hoa"
  | "Hộp hoa"
  | "Giỏ hoa"
  | "Bình gốm"
  | "Kệ / Vòng hoa";

export type ProductSize = "Tiêu chuẩn" | "Lớn" | "Đặc biệt";

export interface Product {
  id: number;
  slug: string;
  name: string;
  price: number;
  badge: string;
  style: ProductStyle;
  occasion: ProductOccasion;
  img: string;
  hoverImg: string;
  hoverLabel: string;
  desc: string;
  careNote: string;
  blooms: string[];
}

export interface HeroSlide {
  id: number;
  title: string;
  shortTitle: string;
  desc: string;
  img: string;
  productSlug: string;
}

export interface OccasionItem {
  num: string;
  subtitle: string;
  title: ProductOccasion;
  img: string;
  alt: string;
}

export interface EventServicePackage {
  id: string;
  category: "wedding" | "corporate" | "private";
  eyebrow: string;
  title: string;
  desc: string;
  bullets: string[];
  priceFrom: string;
  img: string;
  alt: string;
}

export interface SeasonInfo {
  key: "spring" | "summer" | "autumn" | "winter";
  tabLabel: string;
  months: string;
  cardTitle: string;
  cardSummary: string;
  dotColor: string;
  eyebrow: string;
  title: string;
  desc: string;
  blooms: string;
  palette: string;
  longevity: string;
  usage: string;
  img: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SIZE_PRICE_DELTA: Record<ProductSize, number> = {
  "Tiêu chuẩn": 0,
  Lớn: 300000,
  "Đặc biệt": 650000,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    title: "Hồng Juliet",
    shortTitle: "Hồng Juliet",
    desc: "Phù hợp cho dịp sinh nhật, kỷ niệm ngày cưới và lời chúc mừng ấm áp.",
    img: "/images/hero_slide_1.webp",
    productSlug: "bo-hoa-hong-juliet",
  },
  {
    id: 1,
    title: "Tú Cầu Hồng Phai",
    shortTitle: "Tú Cầu Hồng",
    desc: "Phù hợp cho dịp hẹn hò, tỏ tình, cảm ơn và những buổi tiệc thân mật.",
    img: "/images/hero_slide_2.webp",
    productSlug: "hop-hoa-garden-romance",
  },
  {
    id: 2,
    title: "Tulip Trắng",
    shortTitle: "Tulip Trắng",
    desc: "Phù hợp cho dịp chúc mừng tốt nghiệp, khai trương và tri ân tinh tế.",
    img: "/images/hero_slide_3.webp",
    productSlug: "bo-tulip-trang-tinh-khoi",
  },
];

export const OCCASIONS: OccasionItem[] = [
  {
    num: "01",
    subtitle: "Gửi lời chúc rạng rỡ",
    title: "Sinh nhật",
    img: "/images/occ_birthday.webp",
    alt: "Hoa chúc mừng sinh nhật",
  },
  {
    num: "02",
    subtitle: "Lãng mạn",
    title: "Kỷ niệm & Tình yêu",
    img: "/images/occ_anniversary.webp",
    alt: "Hoa kỷ niệm và tình yêu",
  },
  {
    num: "03",
    subtitle: "Dấu mốc mới",
    title: "Chúc mừng",
    img: "/images/occ_congrats.webp",
    alt: "Hoa chúc mừng thành công",
  },
  {
    num: "04",
    subtitle: "Thịnh vượng",
    title: "Khai trương",
    img: "/images/occ_opening.webp",
    alt: "Hoa khai trương sang trọng",
  },
  {
    num: "05",
    subtitle: "Sẻ chia chân thành",
    title: "Chia buồn & Thăm hỏi",
    img: "/images/occ_sympathy.webp",
    alt: "Hoa chia buồn và thăm hỏi trang nhã",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: "bo-hoa-hong-juliet",
    name: "Bó hoa hồng Juliet",
    price: 890000,
    badge: "Bán chạy",
    style: "Bó hoa",
    occasion: "Sinh nhật",
    img: "/images/prod_juliet_rose.webp",
    hoverImg: "/images/shop_juliet_special.webp",
    hoverLabel: "Bó Juliet phiên bản đặc biệt",
    desc: "Hoa hồng Juliet màu cam đào dịu dàng phối cùng lá khuynh diệp và giấy cotton kem tại tiệm MỘC HOA Thủ Đức.",
    careNote: "Thay nước sạch mỗi 2 ngày, cắt xéo gốc 1–2cm và đặt nơi thoáng mát tránh nắng gắt.",
    blooms: ["Hồng Juliet cam đào", "Lá khuynh diệp bạc", "Hoa sao trắng", "Giấy cotton kem"],
  },
  {
    id: 2,
    slug: "bo-tulip-trang-tinh-khoi",
    name: "Bó tulip trắng tinh khôi",
    price: 1250000,
    badge: "Mới",
    style: "Bó hoa",
    occasion: "Kỷ niệm & Tình yêu",
    img: "/images/prod_white_tulip.webp",
    hoverImg: "/images/shop_tulip_special.webp",
    hoverLabel: "Bó tulip 30 cành đặc biệt",
    desc: "15 cành tulip Hà Lan trắng muốt gói theo phong cách tối giản châu Âu.",
    careNote: "Dùng nước mát hoặc thêm 2–3 viên đá nhỏ, đặt nơi mát mẻ dưới 24°C để tulip giữ dáng bền.",
    blooms: ["Tulip Hà Lan trắng", "Lá tulip tự nhiên", "Giấy lanh kem", "Ruy băng lụa"],
  },
  {
    id: 3,
    slug: "hop-hoa-garden-romance",
    name: "Hộp hoa Garden Romance",
    price: 1450000,
    badge: "Bán chạy",
    style: "Hộp hoa",
    occasion: "Kỷ niệm & Tình yêu",
    img: "/images/prod_garden_romance.webp",
    hoverImg: "/images/shop_garden_special.webp",
    hoverLabel: "Hộp lanh Garden cỡ đại",
    desc: "Hộp vải lanh sang trọng với hoa hồng vườn hồng phai, hồng kem và lá bạc.",
    careNote: "Châm nhẹ 30–50ml nước sạch vào xốp dưỡng hoa mỗi ngày, không tưới trực tiếp lên cánh hoa.",
    blooms: ["Hồng vườn hồng phai", "Hồng kem Đà Lạt", "Lá bạc eucalyptus", "Hộp vải lanh thủ công"],
  },
  {
    id: 4,
    slug: "bo-hoa-mua-he",
    name: "Bó hoa mùa hè",
    price: 750000,
    badge: "",
    style: "Bó hoa",
    occasion: "Sinh nhật",
    img: "/images/prod_summer_bouquet.webp",
    hoverImg: "/images/shop_summer_bouquet_special.webp",
    hoverLabel: "Bó mùa hè phiên bản lớn",
    desc: "Thiết kế bay bổng với cúc tana, hoa cosmos kem và tán lá xanh dịu mắt.",
    careNote: "Cắm bình cao cổ với nước sạch pha gói dưỡng hoa tặng kèm để hoa tươi 4–6 ngày.",
    blooms: ["Cúc tana trắng", "Cosmos kem", "Cẩm chướng nhí", "Lá xanh theo mùa"],
  },
  {
    id: 5,
    slug: "bo-hoa-hong-ecuador",
    name: "Bó hoa hồng Ecuador",
    price: 1650000,
    badge: "",
    style: "Bó hoa",
    occasion: "Chúc mừng",
    img: "/images/prod_ecuador_rose.webp",
    hoverImg: "/images/shop_ecuador_special.webp",
    hoverLabel: "Bó Ecuador 25 cành đặc biệt",
    desc: "Hoa hồng Ecuador thân dài cánh dày màu kem phấn cùng hoa astilbe mềm mại.",
    careNote: "Gỡ lớp giấy giữ ẩm ở chân hoa và cắm ngập 1/3 thân trong nước sạch có gói dưỡng hoa.",
    blooms: ["Hồng Ecuador kem phấn", "Astilbe mềm mại", "Lá ô liu", "Ruy băng lụa tơ"],
  },
  {
    id: 6,
    slug: "gio-hoa-thanh-lich",
    name: "Giỏ hoa thanh lịch",
    price: 1100000,
    badge: "",
    style: "Giỏ hoa",
    occasion: "Khai trương",
    img: "/images/shop_elegant_basket_td.webp",
    hoverImg: "/images/shop_large_basket_special.webp",
    hoverLabel: "Giỏ hoa mây cỡ đại",
    desc: "Giỏ mây đan thủ công cắm cẩm tú cầu trắng, hồng kem và cành ô liu.",
    careNote: "Châm nước mát vào xốp mỗi sáng và giữ giỏ hoa ở nơi thoáng khí tránh gió điều hòa thổi trực tiếp.",
    blooms: ["Cẩm tú cầu trắng", "Hồng kem Đà Lạt", "Cành ô liu", "Giỏ mây đan tay"],
  },
  {
    id: 7,
    slug: "bo-mau-don-lua-hong",
    name: "Bó mẫu đơn lụa hồng",
    price: 1850000,
    badge: "Theo mùa",
    style: "Bó hoa",
    occasion: "Kỷ niệm & Tình yêu",
    img: "/images/shop_peony_silk.webp",
    hoverImg: "/images/shop_peony_special.webp",
    hoverLabel: "Bó mẫu đơn cỡ đại",
    desc: "Hoa mẫu đơn cánh kép hồng phấn kết hợp hồng vườn kem, gói giấy lanh và ruy băng lụa.",
    careNote: "Mẫu đơn nở đẹp nhất ở nhiệt độ phòng mát mẻ, thay nước hàng ngày để cánh giữ độ căng bóng.",
    blooms: ["Mẫu đơn cánh kép", "Hồng vườn kem", "Lá khuynh diệp", "Giấy lanh cao cấp"],
  },
  {
    id: 8,
    slug: "vong-hoa-chia-buon-bach-lien",
    name: "Vòng hoa chia buồn Bạch Liên",
    price: 2150000,
    badge: "Trang nghiêm",
    style: "Kệ / Vòng hoa",
    occasion: "Chia buồn & Thăm hỏi",
    img: "/images/shop_sympathy_wreath_std.webp",
    hoverImg: "/images/shop_sympathy_wreath_special.webp",
    hoverLabel: "Vòng hoa chia buồn đặc biệt",
    desc: "Vòng hoa chia buồn kết từ cúc trắng, hồng trắng, lan hồ điệp trắng và lá xanh dịu trang nghiêm.",
    careNote: "Kèm banner chia buồn in chữ trang nhã và giao tận nơi đúng giờ viếng.",
    blooms: ["Lan hồ điệp trắng", "Hồng trắng Đà Lạt", "Cúc trắng", "Lá xanh trang nghiêm"],
  },
  {
    id: 9,
    slug: "hop-hoa-nang-mai",
    name: "Hộp hoa nắng mai",
    price: 950000,
    badge: "",
    style: "Hộp hoa",
    occasion: "Chúc mừng",
    img: "/images/shop_sunflower_box.webp",
    hoverImg: "/images/shop_sunflower_box_special.webp",
    hoverLabel: "Hộp hướng dương cỡ đại",
    desc: "Hộp vải lanh mở nắp với hướng dương rực rỡ, cúc tana trắng và lá ô liu tươi.",
    careNote: "Giữ ẩm phần xốp hoa mỗi ngày giúp hướng dương giữ sắc vàng rực suốt 5–6 ngày.",
    blooms: ["Hướng dương Đà Lạt", "Cúc tana trắng", "Lá ô liu tươi", "Hộp vải lanh"],
  },
  {
    id: 10,
    slug: "bo-cuc-mau-don-kem",
    name: "Bó cúc mẫu đơn kem",
    price: 980000,
    badge: "Mới",
    style: "Bó hoa",
    occasion: "Sinh nhật",
    img: "/images/shop_chrysanthemum_cream.webp",
    hoverImg: "/images/shop_chrysanthemum_bouquet_special.webp",
    hoverLabel: "Bó cúc mẫu đơn cỡ lớn",
    desc: "Cúc mẫu đơn kem phấn phối cùng hồng trà và lá khuynh diệp, gói giấy lanh dịu mắt.",
    careNote: "Cúc mẫu đơn rất bền hoa, có thể giữ tươi 7–10 ngày khi thay nước sạch đều đặn.",
    blooms: ["Cúc mẫu đơn kem phấn", "Hồng trà", "Lá khuynh diệp", "Giấy lanh"],
  },
  {
    id: 11,
    slug: "binh-lan-ho-diep-trang",
    name: "Bình lan hồ điệp trắng",
    price: 1950000,
    badge: "Đặc biệt",
    style: "Bình gốm",
    occasion: "Khai trương",
    img: "/images/shop_orchid_ceramic.webp",
    hoverImg: "/images/shop_orchid_special.webp",
    hoverLabel: "Chậu lan đa cành cỡ đại",
    desc: "Lan hồ điệp trắng tinh khôi phối rêu xanh trong chậu gốm mộc, phù hợp khai trương & chúc mừng.",
    careNote: "Phun sương nhẹ vào gốc rêu 2–3 ngày/lần, tránh tưới đọng nước lên cánh lan.",
    blooms: ["Lan hồ điệp trắng", "Rêu xanh tự nhiên", "Chậu gốm mộc thủ công"],
  },
  {
    id: 12,
    slug: "vong-hoa-khai-truong-rang-ro",
    name: "Vòng hoa khai trương Rạng Rỡ",
    price: 2450000,
    badge: "Khai trương",
    style: "Kệ / Vòng hoa",
    occasion: "Khai trương",
    img: "/images/shop_opening_wreath_std.webp",
    hoverImg: "/images/shop_opening_wreath_special.webp",
    hoverLabel: "Vòng hoa khai trương đặc biệt",
    desc: "Kệ vòng hoa khai trương hiện đại với hồng cam đào, cẩm tú cầu kem và lá nhiệt đới tươi.",
    careNote: "Miễn phí thiết kế bảng chúc mừng in đồng bộ tông màu và giao lắp đặt tận nơi.",
    blooms: ["Hồng cam đào", "Cẩm tú cầu kem", "Lá nhiệt đới", "Khung kệ gỗ hiện đại"],
  },
  {
    id: 13,
    slug: "bo-hoa-sen-hong-dong-thap",
    name: "Bó hoa sen hồng Đồng Tháp",
    price: 680000,
    badge: "Hoa Việt",
    style: "Bó hoa",
    occasion: "Chúc mừng",
    img: "/images/shop_vn_lotus_std.webp",
    hoverImg: "/images/shop_vn_lotus_special.webp",
    hoverLabel: "Bó sen hồng 20 cành đặc biệt",
    desc: "Sen hồng Đồng Tháp tươi thơm dịu cùng đài sen xanh và lá sen gấp thủ công, gói giấy kraft mộc.",
    careNote: "Cắm ngập thân sen trong bình nước mát và tránh ánh nắng trực tiếp để hương sen lan tỏa lâu.",
    blooms: ["Sen hồng Đồng Tháp", "Đài sen xanh", "Lá sen gấp thủ công", "Giấy kraft mộc"],
  },
  {
    id: 14,
    slug: "binh-gom-cuc-hoa-mi-da-lat",
    name: "Bình gốm cúc họa mi Đà Lạt",
    price: 790000,
    badge: "Hoa Việt",
    style: "Bình gốm",
    occasion: "Sinh nhật",
    img: "/images/shop_vn_daisy_std.webp",
    hoverImg: "/images/shop_vn_daisy_special.webp",
    hoverLabel: "Bình cúc họa mi cỡ đại",
    desc: "Những đóa cúc họa mi trắng muốt từ Đà Lạt cắm tự nhiên trong bình gốm mộc ấm áp.",
    careNote: "Thay nước bình gốm mỗi 2 ngày và tỉa bỏ lá ngập nước để nước luôn trong sạch.",
    blooms: ["Cúc họa mi Đà Lạt", "Lá xanh đồng nội", "Bình gốm mộc Bát Tràng"],
  },
  {
    id: 15,
    slug: "gio-hoa-dong-tien-cat-tuong",
    name: "Giỏ hoa đồng tiền & cát tường",
    price: 1050000,
    badge: "Hoa Việt",
    style: "Giỏ hoa",
    occasion: "Khai trương",
    img: "/images/shop_vn_gerbera_std.webp",
    hoverImg: "/images/shop_vn_gerbera_special.webp",
    hoverLabel: "Giỏ đồng tiền cỡ đại",
    desc: "Đồng tiền cam phấn rạng rỡ phối cùng cát tường kem và lá khuynh diệp trong giỏ mây đan tay.",
    careNote: "Châm nước nhẹ vào xốp mỗi sáng giúp đồng tiền và cát tường tươi lâu 5–7 ngày.",
    blooms: ["Đồng tiền cam phấn", "Cát tường kem", "Lá khuynh diệp", "Giỏ mây đan tay"],
  },
];

export const EVENT_SERVICES: EventServicePackage[] = [
  {
    id: "wedding",
    category: "wedding",
    eyebrow: "TIỆC CƯỚI NGHỆ THUẬT",
    title: "Hoa cưới & Không gian tiệc",
    desc: "Thiết kế cổng hoa tự nhiên, lối đi sân khấu, hoa bàn tiệc dài và hoa cầm tay cô dâu theo câu chuyện riêng của hai bạn.",
    bullets: [
      "Cổng hoa & backdrop chụp ảnh lưu niệm",
      "Hoa bàn Gallery, bàn tiệc & nến sáp ong",
      "Hoa cầm tay cô dâu & hoa cài áo chú rể",
    ],
    priceFrom: "Từ 18.000.000đ",
    img: "/images/event_pkg_wedding.webp",
    alt: "Trang trí cổng hoa và tiệc cưới sân vườn tự nhiên tại TP.HCM",
  },
  {
    id: "giatien",
    category: "wedding",
    eyebrow: "LỄ GIA TIÊN",
    title: "Trang trí bàn gia tiên",
    desc: "Kết hợp nét trang nghiêm truyền thống Việt Nam cùng sắc hoa sen, hoa lan và hồng kem thanh nhã, phù hợp không gian nhà phố và biệt thự.",
    bullets: [
      "Cặp bình hoa bàn thờ gia tiên & chữ hỷ thủ công",
      "Hoa bàn hai họ, bộ ấm trà & khay trầu cau",
      "Cổng hoa chào khách trước nhà",
    ],
    priceFrom: "Từ 9.500.000đ",
    img: "/images/event_pkg_giatien.webp",
    alt: "Trang trí hoa tươi lễ gia tiên truyền thống Việt Nam",
  },
  {
    id: "corporate",
    category: "corporate",
    eyebrow: "SỰ KIỆN DOANH NGHIỆP",
    title: "Hội thảo & Ra mắt thương hiệu",
    desc: "Phối hoa theo bộ nhận diện thương hiệu cho lễ khai trương, họp báo, triển lãm sản phẩm và hội nghị khách hàng cao cấp.",
    bullets: [
      "Cụm hoa backdrop & bục phát biểu sân khấu",
      "Kệ hoa khai trương kiến trúc hiện đại",
      "Quà hoa mini & xuất hóa đơn VAT đầy đủ",
    ],
    priceFrom: "Từ 8.500.000đ",
    img: "/images/event_pkg_corporate.webp",
    alt: "Hoa trang trí sự kiện doanh nghiệp, hội thảo và ra mắt thương hiệu",
  },
  {
    id: "private",
    category: "private",
    eyebrow: "TIỆC RIÊNG & BOUTIQUE",
    title: "Tiệc tối & Hoa định kỳ tuần",
    desc: "Bày trí bàn tiệc kỷ niệm, sinh nhật thân mật hoặc cung cấp hoa cắm bình gốm thay mới mỗi tuần cho khách sạn, phòng trưng bày và quán cà phê.",
    bullets: [
      "Hoa chạy dọc bàn tiệc & bình hoa thấp",
      "Gói thay hoa tươi định kỳ 1–2 lần/tuần",
      "Miễn phí bình gốm Bát Tràng & chăm sóc",
    ],
    priceFrom: "Từ 4.500.000đ",
    img: "/images/event_pkg_private.webp",
    alt: "Trang trí hoa bàn tiệc tối thân mật và không gian thương mại",
  },
];

export const EVENT_BENTO_ITEMS = [
  {
    img: "/images/event_bento_1.webp",
    alt: "Cổng hoa cưới sân vườn tại Việt Nam",
    span: "col-span-2 row-span-2",
  },
  {
    img: "/images/event_bento_2.webp",
    alt: "Trang trí hoa lễ gia tiên",
    span: "col-span-1 row-span-1",
  },
  {
    img: "/images/event_bento_3.webp",
    alt: "Kệ hoa khai trương cửa hàng",
    span: "col-span-1 row-span-1",
  },
  {
    img: "/images/event_bento_4.webp",
    alt: "Bàn tiệc cưới ấm cúng tại nhà hàng Việt",
    span: "col-span-2 row-span-1",
  },
  {
    img: "/images/event_bento_5.webp",
    alt: "Hoa trang trí sự kiện thương hiệu",
    span: "col-span-1 row-span-1",
  },
  {
    img: "/images/event_bento_6.webp",
    alt: "Hoa cưới cầm tay cô dâu",
    span: "col-span-1 row-span-1",
  },
  {
    img: "/images/event_bento_7.webp",
    alt: "Trang trí hoa sự kiện lễ tốt nghiệp đại học tại khuôn viên trường",
    span: "col-span-2 row-span-1",
  },
];

export const SEASONS: SeasonInfo[] = [
  {
    key: "spring",
    tabLabel: "Mùa Xuân (Tháng 1–3)",
    months: "THÁNG 1 – 3",
    cardTitle: "Mùa Xuân · Đào & Mẫu đơn",
    cardSummary: "Đào bích, mẫu đơn phấn, thủy tiên và tuyết mai cho tiệc tân niên & cưới đầu năm.",
    dotColor: "bg-dusty-rose",
    eyebrow: "MÙA XUÂN · THÁNG 1 – 3",
    title: "Sắc xuân đào thắm & mẫu đơn",
    desc: "Những ngày đầu năm rạng rỡ với đào bích, hoa mẫu đơn phấn, thủy tiên và cành tuyết mai — mang hơi thở tươi mới, sum vầy cho lễ tân niên và tiệc cưới mùa xuân.",
    blooms: "Mẫu đơn, Đào bích, Tuyết mai",
    palette: "Hồng phấn, Trắng sứ, Xanh non",
    longevity: "Tươi 5–6 ngày",
    usage: "Tân niên, Tiệc cưới đầu năm",
    img: "/images/shop_peony_silk.webp",
  },
  {
    key: "summer",
    tabLabel: "Mùa Hạ (Tháng 4–6)",
    months: "THÁNG 4 – 6",
    cardTitle: "Mùa Hạ · Sen hồng & Tú cầu",
    cardSummary: "Sen Đồng Tháp, cẩm tú cầu xanh và hướng dương rực rỡ cho tiệc sân vườn.",
    dotColor: "bg-sage-green",
    eyebrow: "MÙA HẠ · THÁNG 4 – 6",
    title: "Nắng hạ cùng sen hồng & tú cầu",
    desc: "Sen hồng Đồng Tháp thanh khiết kết hợp cùng cẩm tú cầu xanh dịu mắt và lá bạc — lựa chọn lý tưởng cho lễ gia tiên mùa hạ và các buổi tiệc sân vườn ngoài trời.",
    blooms: "Sen Đồng Tháp, Cẩm tú cầu",
    palette: "Hồng sen, Xanh dịu, Trắng kem",
    longevity: "Bền nhiệt 4–5 ngày",
    usage: "Lễ gia tiên, Tiệc sân vườn",
    img: "/images/shop_vn_lotus_std.webp",
  },
  {
    key: "autumn",
    tabLabel: "Mùa Thu (Tháng 7–9)",
    months: "THÁNG 7 – 9",
    cardTitle: "Mùa Thu · Cúc họa mi & Thạch thảo",
    cardSummary: "Cúc họa mi Đà Lạt, thạch thảo tím nhạt và cỏ lau khô dịu dàng, tinh khôi.",
    dotColor: "bg-warm-ivory",
    eyebrow: "MÙA THU · THÁNG 7 – 9",
    title: "Mùa thu dịu êm với cúc họa mi",
    desc: "Cúc họa mi Đà Lạt cánh nhỏ tinh khôi đan xen thạch thảo tím nhạt và cỏ lau mềm mại, mang lại cảm giác nhẹ nhàng, hoài niệm cho những buổi tiệc tối ấm cúng.",
    blooms: "Cúc họa mi, Thạch thảo, Cỏ lau",
    palette: "Trắng tinh khôi, Tím khói, Vàng rơm",
    longevity: "Tươi 5–7 ngày",
    usage: "Tiệc kỷ niệm, Boutique",
    img: "/images/shop_vn_daisy_std.webp",
  },
  {
    key: "winter",
    tabLabel: "Mùa Đông (Tháng 10–12)",
    months: "THÁNG 10 – 12",
    cardTitle: "Mùa Đông · Hellebore & Hồng Ecuador",
    cardSummary: "Hellebore kem sữa, hồng Ecuador, scabiosa hồng tro và lá ô liu trầm ấm.",
    dotColor: "bg-sage-green",
    eyebrow: "MÙA ĐÔNG · THÁNG 10 – 12",
    title: "Sắc kem trầm ấm & hồng tro giao mùa",
    desc: "Sự kết hợp giữa hoa hellebore màu kem sữa, hồng Ecuador, scabiosa hồng tro và lá ô liu — tôn vinh vẻ đẹp tĩnh lặng, sang trọng của những ngày cuối năm.",
    blooms: "Hellebore, Hồng Ecuador",
    palette: "Kem sữa, Hồng tro, Ô liu",
    longevity: "Tươi 5–7 ngày",
    usage: "Tiệc tối, Lễ cưới trong nhà",
    img: "/images/seasonal_collection.webp",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "“Hoa hồng Juliet giữ được độ tươi gần một tuần. Cách phối giấy gói và ruy băng lụa rất tinh tế, tấm thiệp viết tay khiến mẹ mình xúc động lắm.”",
    author: "Minh Anh Nguyễn",
    context: "Bó hoa hồng Juliet · Quận 2",
  },
  {
    id: 2,
    quote:
      "“Đặt hoa sự kiện ra mắt cửa hàng của công ty, đội ngũ tư vấn gu thẩm mỹ cực kỳ hiện đại, không bị sến hay rập khuôn như các tiệm hoa truyền thống.”",
    author: "Hoàng Nam Trần",
    context: "Hoa sự kiện · Quận 1",
  },
  {
    id: 3,
    quote:
      "“Mình đặt hộp hoa Garden Romance tặng kỷ niệm 3 năm. Shop chụp ảnh gửi trước khi giao và giao đúng khung giờ hẹn, rất chuyên nghiệp.”",
    author: "Thảo Vy Lê",
    context: "Hộp hoa Garden Romance · Phú Nhuận",
  },
];

export const JOURNAL_PHOTOS = {
  featured: {
    img: "/images/about_storefront.webp",
    alt: "Góc bàn gỗ gói hoa thủ công tại tiệm hoa MỘC HOA Thủ Đức",
  },
  col2: [
    {
      img: "/images/about_interior_main.webp",
      alt: "Không gian bên trong tiệm hoa MỘC HOA nhìn ra đường Võ Văn Ngân",
    },
    {
      img: "/images/about_interior_display.webp",
      alt: "Kệ trưng bày hoa sen và hoa tươi buổi sáng tại tiệm MỘC HOA",
    },
  ],
  col3: [
    {
      img: "/images/about_interior_counter.webp",
      alt: "Bàn gói hoa với giấy lanh và ruy băng lụa tại tiệm MỘC HOA",
    },
    {
      img: "/images/journal_2.webp",
      alt: "Buộc ruy băng lụa và gắn thiệp viết tay tại tiệm MỘC HOA",
    },
  ],
};

export const DELIVERY_SLOTS = [
  "Hỏa tốc trong 2 giờ",
  "Sáng (08:00 – 11:30)",
  "Chiều (13:30 – 17:00)",
  "Tối (17:30 – 20:30)",
];

export const CARD_SUGGESTIONS = [
  {
    label: "Chúc mừng sinh nhật",
    text: "Chúc mừng sinh nhật thật rực rỡ và nhiều niềm vui!",
  },
  {
    label: "Lời cảm ơn",
    text: "Cảm ơn vì đã luôn đồng hành và yêu thương!",
  },
  {
    label: "Gửi chút bình yên",
    text: "Gửi chút bình yên và hương hoa dịu dàng đến bạn hôm nay.",
  },
];

export const EVENT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Nên đặt lịch tư vấn hoa cưới và hoa sự kiện trước bao lâu?",
    answer:
      "Với tiệc cưới hoặc lễ gia tiên, MỘC HOA khuyến nghị đặt lịch trước 3–6 tuần để đội ngũ có đủ thời gian khảo sát không gian, chốt bảng màu và đặt riêng nguồn hoa theo mùa từ Đà Lạt hoặc hoa nhập khẩu. Với sự kiện doanh nghiệp quy mô vừa, tiệm có thể tiếp nhận trước 5–7 ngày.",
  },
  {
    id: "faq-2",
    question: "MỘC HOA có gửi ảnh sản phẩm hoàn thiện trước khi giao không?",
    answer:
      "Có. Với mọi đơn hoa cá nhân cũng như hạng mục hoa sự kiện, thợ cắm hoa tại tiệm đều chụp ảnh thực tế gửi qua Zalo để bạn kiểm tra màu sắc, bố cục và lời chúc trên thiệp trước khi giao hoặc bàn giao tại địa điểm.",
  },
  {
    id: "faq-3",
    question: "Tiệm có xuất hóa đơn VAT cho doanh nghiệp và nhận thanh toán linh hoạt không?",
    answer:
      "MỘC HOA hỗ trợ xuất hóa đơn VAT điện tử đầy đủ cho các gói hoa khai trương, hội nghị, ra mắt thương hiệu và hợp đồng hoa định kỳ theo tuần/tháng. Quý khách có thể thanh toán qua chuyển khoản VietQR, MoMo/VNPay hoặc tiền mặt khi nhận hoa.",
  },
  {
    id: "faq-4",
    question: "Khu vực giao hoa hỏa tốc 2 giờ áp dụng ở đâu và phí giao như thế nào?",
    answer:
      "Tiệm miễn phí giao hoa trong phường Thủ Đức (khu vực Linh Chiểu, Võ Văn Ngân và lân cận) cho đơn từ 700.000đ. Các quận trung tâm và khu vực khác tại TP.HCM có mức phí đồng giá 35.000đ với khung giờ hẹn chính xác.",
  },
];
