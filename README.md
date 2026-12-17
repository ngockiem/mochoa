# MỘC HOA — Tiệm Hoa Tươi Thủ Đức

> **Lưu ý bản quyền & mục đích sử dụng:** Đây là **trang web mẫu (demo) thuộc sản phẩm của [NK làm web](https://nklamweb.com)**, được xây dựng nhằm giới thiệu mẫu giao diện website tiệm hoa tươi cao cấp và dịch vụ thiết kế web theo yêu cầu. Toàn bộ thông tin cửa hàng, giá bán và đơn hàng trong trang mang tính chất minh họa.

- **Website mẫu (Demo):** `https://mochoa.nklamweb.com`
- **Đơn vị thiết kế & phát triển:** [NK làm web](https://nklamweb.com)

---

## 1. Tổng quan dự án

**MỘC HOA — Tiệm Hoa Tươi Thủ Đức** là website thương mại điện tử & giới thiệu dịch vụ hoa tươi nghệ thuật mang phong cách mộc mạc, tinh tế (Editorial Floral Botanical), hỗ trợ trọn vẹn trải nghiệm trên cả Desktop và Mobile.

### Các trang & tính năng chính

- **Trang chủ (`/`):**
  - Hero 3D Slider tương tác với 3 bó hoa chủ đạo (chuyển slide mượt tức thì không chờ tải ảnh), vòng hoa góc và hiệu ứng ánh sáng nhẹ.
  - Lưới Bento lọc nhanh theo **5 dịp đặc biệt** (Sinh nhật, Kỷ niệm & Tình yêu, Chúc mừng, Khai trương, Chia buồn & Thăm hỏi).
  - Khu vực sản phẩm bán chạy có lọc theo dịp và mức giá, câu chuyện thương hiệu, quy trình gửi hoa kèm thiệp viết tay, portfolio sự kiện, bộ sưu tập theo mùa, cảm nhận khách hàng và nhật ký hoa `@MOCHOA.THUDUC`.
- **Cửa hàng hoa (`/cua-hang`):**
  - 15 thiết kế hoa đa dạng, hỗ trợ lọc kết hợp theo **Dịp tặng**, **Kiểu dáng**, **Mức giá**, **Sắp xếp**, tìm kiếm trực tiếp và phân trang mượt mà.
  - Hiệu ứng chuyển đổi giữa phiên bản **Tiêu chuẩn** và **Đặc biệt** khi rê chuột (lazy-load có chủ đích để tối ưu tốc độ tải trang).
  - Hộp thoại **Xem nhanh (Quick View)** chọn kích thước, thêm vào yêu thích và giỏ hàng tức thì.
- **Chi tiết sản phẩm (`/cua-hang/[slug]`):**
  - Xuất tĩnh toàn bộ route sản phẩm qua `generateStaticParams`, chuyển ảnh Tiêu chuẩn / Đặc biệt không giật, chọn 3 kích thước (Tiêu chuẩn, Lớn, Đặc biệt), thành phần hoa lá, hướng dẫn chăm sóc và gợi ý tương đồng.
- **Hoa sự kiện & Mùa hoa (`/hoa-su-kien`):**
  - Lọc 4 gói dịch vụ trang trí (Hoa cưới, Bàn gia tiên, Doanh nghiệp & Khai trương, Tiệc riêng & Hoa định kỳ), portfolio 7 không gian thực tế, quy trình đồng hành 4 bước.
  - Trình khám phá **Nhịp điệu bốn mùa hoa** (Xuân – Hạ – Thu – Đông) có tải trước khi cuộn gần tới, kèm danh sách câu hỏi thường gặp (FAQ Accordion) và form đặt lịch tư vấn.
- **Về chúng tôi (`/ve-chung-toi`):**
  - Câu chuyện thương hiệu MỘC HOA, 4 giá trị cốt lõi và thông tin ghé thăm tiệm tại Thủ Đức.
- **Giỏ hàng & Thanh toán (`/gio-hang`):**
  - Lưu trữ giỏ hàng & yêu thích bền vững trong `localStorage`, đồng bộ Mini-Cart trên Header.
  - Form giao nhận có tùy chọn "Tôi là người nhận hoa", bộ chọn ngày giao (Custom Calendar), chọn khung giờ giao 2 giờ.
  - Tính năng **xem trước thiệp viết tay trực tiếp (Live Handwritten Card Preview)** kèm câu chúc gợi ý, áp dụng mã giảm giá demo `MOCHOA10` (giảm 10%) và 3 phương thức thanh toán (VietQR, MoMo/VNPay, COD).
- **Thanh thông báo bản quyền demo (`.demo-notice`):**
  - Hiển thị cố định phía trên cùng mọi trang dẫn về **[NK làm web](https://nklamweb.com)**.

---

## 2. Công nghệ sử dụng

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, hỗ trợ xuất tĩnh `output: "export"`)
- **Ngôn ngữ:** TypeScript 5 & React 19
- **Giao diện:** Tailwind CSS v4 (hệ thống token màu & typography tùy chỉnh)
- **Hiệu ứng:** Motion (`motion/react`)
- **Biểu tượng:** Lucide React (`lucide-react`)
- **Tối ưu ảnh:** `next/image` (AVIF/WebP ở chế độ server/dev và custom loader riêng ở chế độ xuất tĩnh GitHub Pages)

---

## 3. Hướng dẫn chạy Local & Build

### Yêu cầu môi trường
- Node.js `>= 20.x`
- npm `>= 10.x`

### Cài đặt & chạy phát triển (Development)
```bash
npm install
npm run dev
```
Truy cập ứng dụng tại `http://localhost:3000`.

### Kiểm tra Lint & Build thông thường (Server / Standalone)
```bash
npm run lint
npm run build
npm run start
```

### Build xuất tĩnh cho GitHub Pages (`out/`)
```bash
npm run build:gh-pages
```
Hoặc chạy trực tiếp với biến môi trường:
```bash
GITHUB_PAGES=true npm run build
```
Toàn bộ mã nguồn tĩnh (HTML, CSS, JS, hình ảnh, `CNAME`, `.nojekyll`) sẽ được xuất vào thư mục `out/`.

---

## 4. Hướng dẫn Deploy lên GitHub Pages & Cấu hình Cloudflare DNS

### Bước 1: Kích hoạt GitHub Pages bằng GitHub Actions
1. Đẩy toàn bộ mã nguồn lên nhánh `main` của repository trên GitHub.
2. Truy cập **Settings → Pages** trên repository GitHub.
3. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` sẽ tự động chạy mỗi khi có commit mới lên nhánh `main` (hoặc kích hoạt thủ công ở tab **Actions → Deploy MỘC HOA to GitHub Pages → Run workflow**).
5. Workflow tự động chạy `GITHUB_PAGES=true npm run build`, đảm bảo có `out/CNAME` (`mochoa.nklamweb.com`) và `out/.nojekyll`, sau đó publish lên GitHub Pages.

### Bước 2: Trỏ tên miền phụ trên Cloudflare DNS
1. Đăng nhập bảng điều khiển **Cloudflare** và chọn tên miền `nklamweb.com`.
2. Vào mục **DNS → Records → Add record**:
   - **Type:** `CNAME`
   - **Name:** `mochoa`
   - **Target:** `<tên-tài-khoản-github>.github.io` (ví dụ: `ngockiem.github.io`)
   - **Proxy status:** **TẮT Proxy — chuyển sang DNS only (biểu tượng đám mây màu xám)** trong quá trình xác thực tên miền và cấp chứng chỉ SSL.
   - **TTL:** Auto
3. Nhấn **Save**.

### Bước 3: Xác thực tên miền & bật Enforce HTTPS trên GitHub Pages
1. Quay lại **GitHub Repository → Settings → Pages → Custom domain**.
2. Kiểm tra ô Custom domain đã nhận `mochoa.nklamweb.com` (đọc tự động từ file `CNAME`). Chờ GitHub hiển thị **DNS check successful**.
3. Sau khi GitHub cấp xong chứng chỉ TLS/SSL (thường mất 2–15 phút), tích chọn **Enforce HTTPS**.
4. *(Tùy chọn)* Nếu muốn bật lại Cloudflare Proxy (đám mây cam) sau khi GitHub đã cấp SSL và bật Enforce HTTPS, hãy vào Cloudflare **SSL/TLS → Overview** và chắc chắn chế độ mã hóa đang là **Full (strict)** để tránh lỗi vòng lặp chuyển hướng (`ERR_TOO_MANY_REDIRECTS`).

---

© 2026 Trang web mẫu (demo) phát triển bởi **[NK làm web](https://nklamweb.com)**.
