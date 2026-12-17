Hãy thêm thanh thông báo .demo-notice nằm trên cùng của trang (ngay trên <header>), dùng role="note":
Nội dung: logo ./images/NK.svg (alt="NK làm web", width="42", height="20") + dòng chữ Đây là trang web mẫu — nội dung không có thực và là sản phẩm của <strong>NK làm web</strong>.
Style: nền #1e3a8a, chữ #ffffff, font "Be Vietnam Pro", sans-serif 13px (line-height: 1.45), <strong> font-weight: 700.
Khung .demo-notice-inner: width: 92%, max-width: 1440px, margin: 0 auto, padding: 9px 6px, display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px 10px; text-align: center.
Logo .demo-notice-logo: width: 42px; height: auto; flex-shrink: 0; filter: brightness(0) invert(1).
Mobile @media (max-width: 480px): .demo-notice-inner dùng padding: 8px 4px; font-size: 12px; gap: 8px; flex-wrap: nowrap; text-align: left và .demo-notice-logo dùng width: 30px.