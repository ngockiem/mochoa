import Image from "next/image";

export function DemoNotice() {
  return (
    <div className="demo-notice" role="note" aria-label="Thông báo trang web mẫu">
      <div className="demo-notice-inner">
        <Image
          className="demo-notice-logo"
          src="/images/NK.svg"
          alt="NK làm web"
          width={42}
          height={20}
          priority
          referrerPolicy="no-referrer"
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <a
            href="https://nklamweb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-white/70 underline-offset-2 hover:decoration-white transition-colors"
          >
            <strong>NK làm web</strong>
          </a>
        </span>
      </div>
    </div>
  );
}
